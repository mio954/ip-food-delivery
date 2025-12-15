class MenuController {
  constructor(model) {
    this.model = model;
  }

  async getByRestaurant(req, res, next) {
    try {
      res.json({
        success: true,
        data: await this.model.getByRestaurant(req.params.restaurant_id)
      });
    } catch (e) { next(e); }
  }

  async create(req, res, next) {
    try {
      res.json({ success: true, data: await this.model.create(req.body) });
    } catch (e) { next(e); }
  }

  async delete(req, res, next) {
    try {
      await this.model.delete(req.params.id);
      res.json({ success: true });
    } catch (e) { next(e); }
  }
  async update(req, res, next) {
    try {
      res.json({ success: true, data: await this.model.update(req.params.id, req.body) });
    } catch (e) { next(e); }
  }
  async uploadImage(req, res, next) {
  try {
    res.json({
      success: true,
      image: `/uploads/${req.file.filename}`,
    });
  } catch (e) {
    next(e);
  }
 }

}

module.exports = MenuController;
