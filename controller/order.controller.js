class OrderController {
  constructor(model) {
    this.model = model;
  }

  async getAll(req, res, next) {
    try {
      const data = await this.model.getAll();
      res.json({ success: true, data });
    } catch (e) {
      next(e);
    }
  }

  async create(req, res, next) {
  try {
    console.log("ORDER BODY:", req.body);

    const order = await this.model.create(req.body);
    console.log("ORDER CREATED:", order);

    
    return res.status(201).json({
      success: true,
      data: order,
    });

  } catch (e) {
    console.error(e);
    next(e);
  }
}
 async delete(req, res, next) {
    try {
      const { id } = req.params;
      await this.model.delete(id);
      res.json({ success: true, message: 'Order deleted successfully' });
    } catch (e) {
      next(e);
    }
  }
  async update(req, res, next) {
    try {
      const { id } = req.params;
      const updatedOrder = await this.model.update(id, req.body);
      res.json({ success: true, data: updatedOrder });
    } catch (e) {
      next(e);
    }
  }
  async updateStatus(req, res, next) {
  try {
    const { status } = req.body;
    const order = await this.model.updateStatus(req.params.id, status);

    return res.json({
      success: true,
      data: order,
    });
  } catch (e) {
    next(e);
  }
 }
}

module.exports = OrderController;
