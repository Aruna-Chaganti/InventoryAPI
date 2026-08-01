const express = require("express");

const app = express();

app.use(express.json());

const PORT = process.env.PORT || 3000;

/*
    Sample Inventory Database
*/
const inventory = {

    DEV001: {
        name: "Apple iPhone 16",
        available: true,
        warehouse: "HYD01"
    },

    DEV002: {
        name: "Samsung Galaxy S25",
        available: true,
        warehouse: "HYD01"
    },

    DEV003: {
        name: "Google Pixel 10",
        available: true,
        warehouse: "BLR01"
    },

    DEV004: {
        name: "OnePlus 14",
        available: true,
        warehouse: "CHE01"
    },

    SAM25: {
        name: "Samsung S25",
        available: true,
        warehouse: "HYD01"
    }

};

/*
    Inventory Check API
*/
app.post("/inventory/check", (req, res) => {

    console.log("------------------------------------------------");
    console.log("Inventory Request Received");
    console.log(req.body);
    console.log("------------------------------------------------");

    const {

        productCode,
        quantity

    } = req.body;

    const product = inventory[productCode];

    if (!product) {

        return res.status(404).json({

            success: false,

            available: false,

            reservationId: null,

            warehouse: null,

            message: "Product Code Not Found",

            items: [
                {
                    productCode: productCode,
                    available: false
                }
            ]

        });

    }

    return res.json({

        success: true,

        available: product.available,

        reservationId: "INV10001",

        warehouse: product.warehouse,

        message: product.available
            ? "Inventory Reserved Successfully"
            : "Inventory Not Available",

        items: [

            {

                productCode: productCode,

                quantity: quantity,

                available: product.available

            }

        ]

    });

});

app.listen(PORT, () => {

    console.log(`Inventory API Running on Port ${PORT}`);

});