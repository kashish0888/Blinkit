// For now, using a dummy cart
let cart = [];

export const getCart = (req, res) => {
  res.json(cart);
};

export const addToCart = (req, res) => {
  const item = req.body;
  cart.push(item);
  res.status(201).json(item);
};

export const removeFromCart = (req, res) => {
  const { id } = req.params;
  cart = cart.filter(item => item.id !== id);
  res.json({ message: "Item removed" });
};
