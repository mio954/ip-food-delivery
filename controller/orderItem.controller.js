class OrderItemController {
  constructor(model) {
    this.model = model;
  }

  async getByOrder(req, res, next) {
    try {
      const data = await this.model.getByOrder(req.params.order_id);
      res.json({ success: true, data });
    } catch (e) {
      next(e);
    }
  }

  async create(req, res, next) {
    try {
      const item = await this.model.create(req.body);
      return res.status(201).json({
        success: true,
        data: item,
      });
    } catch (e) {
      next(e);
    }
  }
}

module.exports = OrderItemController;
