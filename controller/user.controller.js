class UserController {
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
  async getAll(req, res, next) {
  try {
    console.log("GET USERS controller hit");
    const data = await this.model.getAll();
    console.log("DATA:", data);
    res.json({ success: true, data });
  } catch (e) {
    console.error(e);
    next(e);
  }
 }
 async updateRole(req, res, next) {
  try {
    const user = await this.model.updateRole(
      req.params.id,
      req.body.role_id
    );
    res.json({ success: true, data: user });
  } catch (e) {
    next(e);
  }
 } 
}
module.exports = UserController;
