const db = require('../models');
const komikService = require('../services/komikService');

// 2. CONTROLLER CREATE KOMIK (POST)
async function createKomik(req, res) {
  try {
    const komikData = req.body;
    
    // Menambahkan data file jika ada
    if (req.file) {
      komikData.imageType = req.file.mimetype;
      komikData.imageName = req.file.originalname;
      komikData.imageData = req.file.buffer;
    }

    const result = await komikService.createKomik(db, komikData);
    res.status(201).json({ success: true, data: result });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
}

// 3. CONTROLLER READ ALL KOMIK (GET)
async function getAllKomik(req, res) {
  try {
    const result = await komikService.getAllKomik(db);
    res.status(200).json({ 
      success: true,
      data: result 
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

// 4. CONTROLLER READ BY ID (GET)
async function getKomikById(req, res) {
  try {
    const { id } = req.params;
    const result = await komikService.getKomikById(db, id);
    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    res.status(404).json({ success: false, error: error.message });
  }
}

// 5. CONTROLLER UPDATE KOMIK (PUT/PATCH)
async function updateKomik(req, res) {
  try {
    const komikData = req.body;
    
    // Menambahkan data file jika ada
    if (req.file) {
      komikData.imageType = req.file.mimetype;
      komikData.imageName = req.file.originalname;
      komikData.imageData = req.file.buffer;
    }

    const result = await komikService.updateKomik(db, req.params.id, komikData);
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
}

// 6. CONTROLLER DELETE KOMIK (DELETE)
async function deleteKomik(req, res) {
  try {
    const result = await komikService.deleteKomik(db, req.params.id);
    res.json({ success: true, message: result.message });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
}

// 7. EKSPOR SEMUA CONTROLLER
module.exports = {
  createKomik,
  getAllKomik,
  getKomikById,
  updateKomik,
  deleteKomik,
};