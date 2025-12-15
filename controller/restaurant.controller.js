class RestaurantController {
  constructor(model) {
    this.model = model;
  }

  async getAll(req, res, next) {
    try {
      res.json({ success: true, data: await this.model.getAll() });
    } catch (e) { next(e); }
  }

  async getById(req, res, next) {
    try {
      res.json({ success: true, data: await this.model.getById(req.params.id) });
    } catch (e) { next(e); }
  }

  async create(req, res, next) {
    try {
      res.json({ success: true, data: await this.model.create(req.body) });
    } catch (e) { next(e); }
  }

  async update(req, res, next) {
    try {
      res.json({ success: true, data: await this.model.update(req.params.id, req.body) });
    } catch (e) { next(e); }
  }

  async delete(req, res, next) {
    try {
      await this.model.delete(req.params.id);
      res.json({ success: true });
    } catch (e) { next(e); }
  }
}

module.exports = RestaurantController;
