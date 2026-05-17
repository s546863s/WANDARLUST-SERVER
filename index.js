const express = require('express');
const dotenv = require('dotenv');
const cors = require("cors");
const { MongoClient, ServerApiVersion } = require('mongodb');
dotenv.config()

const uri = process.env.MONGODB_URI;

// a dded url website

const app = express()
const PORT = process.env.PORT || 8000;
app.use(cors()); // cors middle wire
app.use(express.json()); // Express middle wire

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});


async function run() {
  try {
    await client.connect();

    // gate Mongo Data In your website started  here

    app.get('/destination', async (req, res) =>{

        const result  = await destinationCollection.find().toArray();
        res.json(result);
    })

    // gate Mongo Data In your website ends  here


    // This work is data base working database create
    const db = client.db("wanderlust"); // database create
    const destinationCollection = db.collection("destination") // collection create


    // Then Create a api 
    app.post("/destinations", async (req, res) =>{
      const destination = req.body; // এখানে কি ; ব্যবহার করা যাবে
      
      console.log('Connect mongo db Data:', destination)
      
      // destinationCollection.insertOne(destination);  // সরাসরি অ্যাড হবে ডাটা কোনো massage চেক করতে পারব না ?
      const result = await destinationCollection.insertOne(destination); // এখন massage চেক করতে পারব 

      res.json(result);



    })

    // This work is data base working end


    
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // await client.close(); // error ব্রেক করতে হবে তাই কমিট করতে হবে ।
  }
}
run().catch(console.dir);

app.get('/', (req, res) =>{
    res.send('Server is rending fine')
})

app.listen(PORT, ()=>{

        console.log("Server is running on port", PORT)

})