import mongoose from "mongoose";

const personSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  age: {
    type: Number,
  },
  favoritesfood: [String],
});

const Person = mongoose.model("Person", personSchema);

async function main() {
  await mongoose.connect("mongodb://localhost:27017/checkpoint");

  const prs1 = new Person({
    name: "slim",
    age: 19,
    favoritesfood: ["chapati", "pizza", "mlewi"],
  });

  await prs1.save();
  await Person.create([
    {name:'anas',age:20},
    {name:'mohamed',favoritesfood:['pizza','mlewi']}

  ])

const prs4 = await Person.find({name:'slim'})
const prs2 = await Person.findById('68ac3b6adb60965a970e0187')

prs.favoritesfood.push('mechwi')
await prs.save()

const prs3= await Person.findOneAndUpdate({name:'anas'},{age:21},{new: true})

await Person.findByIdAndDelete('68ac3c45d0f3e0bdf1807f36')

const prss = await Person.find().select({name: 1 ,_id:0}).sort({name:1}).limit(3).exec()
console.log(prss)

}

main().catch((err) => console.error(err));
