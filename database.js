const { MongoClient } = require('mongodb');


// Connection URL
const url = 'mongodb+srv://learnMongoDb:vivekMongo05@namastenode.nkwwxcb.mongodb.net/';
const client = new MongoClient(url);

// Database Name
const dbName = 'HelloWorld';

async function main() {
  // Use connect method to connect to the server
  await client.connect();
  console.log('Connected successfully to server');
  const db = client.db(dbName);
  const collection = db.collection('user');

  // find the collections
  const findResult = await collection.find({}).toArray();
  console.log('Found documents =>', findResult);

  //insert documents
//   const data = {
//     firstName: 'Rahul',
//     lastName: 'Singh',
//     age: '66'
//   }
//   const insertResult = await collection.insertMany([data]);
//   console.log('Inserted documents =>', insertResult);

//   // update document
//   const updateResult = await collection.updateOne({ firstname: "Rahul" }, { $set: { firstName: "Rahul" } });
//   console.log('Updated documents =>', updateResult);

  // count the documents
  const noOfDocs = await collection.countDocuments({});
  console.log("No of docs",noOfDocs);

  // filter results
  const result = await collection.find({firstName: "Vivek"}).toArray();
  console.log("Filtered res",result);


  return 'done.';
}

main()
  .then(console.log)
  .catch(console.error)
  .finally(() => client.close());



// notes
// go to mongodb website
// create a free m0 cluster
// Create a user
// get the connection string
// install mongoDb compass
// click on connect to a cluser and add connection string
// create a new db using mongo atlas ui
// and add document into it`