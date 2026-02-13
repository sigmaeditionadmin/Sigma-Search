const express = require('express');
const Unblocker = require('unblocker');
const app = express();

// This line is what makes your flying star page show up
app.use(express.static('public'));

const unblocker = new Unblocker({ prefix: '/proxy/' });
app.use(unblocker);

const port = process.env.PORT || 8080;
app.listen(port).on('upgrade', unblocker.onUpgrade);

console.log(`Sigma Search is live on port ${port}`);
