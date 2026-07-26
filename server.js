const express = require('express');

const app = express();

app.use(express.json());

app.post('/inventory/check', (req, res) => {

    console.log("Inventory Request Received");
    console.log(req.body);

    res.json({
        success: true,
        available: true,
        reservationId: "INV10001",
        warehouse: "HYD01",
        message: "Inventory Reserved Successfully",
        items: [
            {
                productCode: "IPHONE16",
                available: true
            },
            {
                productCode: "PREMIUM_PLAN",
                available: true
            },
            {
                productCode: "ESIM",
                available: true
            }
        ]
    });

});

app.listen(3000, () => {
    console.log("Inventory API Running on Port 3000");
});