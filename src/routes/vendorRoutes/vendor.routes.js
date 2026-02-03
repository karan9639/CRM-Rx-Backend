import { Router } from "express";
import { authentication } from "../../middlewares/auth.middleware.js";
import { createVendor } from "../../controllers/vendorControllers/createVendor.controller.js";
import { editVendor } from "../../controllers/vendorControllers/editVendor.controller.js";
import { fetchVendors } from "../../controllers/vendorControllers/fetchVendors.controller.js";
import { viewVendor } from "../../controllers/vendorControllers/viewVendor.controller.js";
import { deleteVendor } from "../../controllers/vendorControllers/deleteVendor.controller.js";
import { createVendorSale } from "../../controllers/vendorControllers/vendorSale/createVendorSale.controller.js";
import { editVendorSale } from "../../controllers/vendorControllers/vendorSale/editVendorSale.controller.js";
import { fetchVendorSales } from "../../controllers/vendorControllers/vendorSale/fetchVendorSales.controller.js";
import { viewVendorSale } from "../../controllers/vendorControllers/vendorSale/viewVendorSale.controller.js";
import { deleteVendorSale } from "../../controllers/vendorControllers/vendorSale/deleteVendorSale.controller.js";
import { getVendorsAllSales } from "../../controllers/vendorControllers/vendorSale/getVendorsAllSales.controller.js";
import { getMyVendorSales } from "../../controllers/vendorControllers/vendorSale/getMyVendorSales.controller.js";

const router = Router();

//Vendor Routes
router.route("/create-vendor").post(authentication, createVendor);
router.route("/edit-vendor/:vendorId").patch(authentication, editVendor);
router.route("/fetch-vendors").get(authentication, fetchVendors);
router.route("view-vendor/:vendorId").get(authentication, viewVendor);
router.route("/delete-vendor/:vendorId").get(authentication, deleteVendor);

//Vendor Sale Route
router.route("/create-vendor-sale").post(authentication, createVendorSale);
router.route("/edit-vendor-sale/:vendorSaleId").patch(authentication, editVendorSale);
router.route("/fetch-vendor-sales").get(authentication, fetchVendorSales);
router.route("view-vendor-sale/:vendorSaleId").get(authentication, viewVendorSale);
router.route("/delete-vendor-sale/:vendorSaleId").get(authentication, deleteVendorSale);
router.route("/fetch-sales-of-vendor/:vendorId").get(authentication, getVendorsAllSales);
router.route("/my-vendor-sales").get(authentication, getMyVendorSales);

export default router;