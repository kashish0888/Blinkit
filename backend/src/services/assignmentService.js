// services/assignmentService.js
import Order, { OrderStatus } from "../models/Order.js";
import DeliveryPartner from "../models/deliveryPartner.js";
import PartnerCursor from "../models/PartnerCursor.js";
import mongoose from "mongoose";

const DELAY_MS = 15000;

export const schedulePartnerAssignment = (orderId) => {
  setTimeout(async () => {
    try {
      const session = await mongoose.startSession();
      await session.withTransaction(async () => {
        const order = await Order.findById(orderId).session(session);
        if (!order || order.status !== OrderStatus.PLACED) return;

        const partners = await DeliveryPartner.find({ activeOrderId: null }).sort("lastAssignedAt").session(session);
        if (partners.length === 0) return; // no free partner right now

        // read last partner (global)
        const cursor = await PartnerCursor.findOneAndUpdate(
          { key: "global" },
          {},
          { upsert: true, new: true, session }
        );

        // pick the first partner that's not the last one used
        let pick = partners[0];
        if (cursor.lastPartnerId && String(partners[0]._id) === String(cursor.lastPartnerId)) {
          pick = partners[1] || partners[0]; // ensure "different from previous one" if possible
        }

        // assign
        order.deliveryPartner = pick._id;
        order.status = OrderStatus.ASSIGNED;
        await order.save({ session });

        pick.activeOrderId = order._id;
        pick.lastAssignedAt = new Date();
        await pick.save({ session });

        cursor.lastPartnerId = pick._id;
        await cursor.save({ session });
      });
      session.endSession();
    } catch (e) {
      console.error("assignment error:", e);
    }
  }, DELAY_MS);
};
