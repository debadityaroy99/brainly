import mongoose from "mongoose"
mongoose.connect("mongodb+srv://debadityaroy99:tushar9roy@droy.bhfbr.mongodb.net/brainly")

const userschema=new mongoose.Schema({
    username:{type:String,required:true,unique:true},
    password:{type:String,required:true}
})

const contentTypes = ['image', 'video', 'article', 'audio']; // Extend as needed

const contentSchema = new mongoose.Schema({
  link: { type: String, required: true },
  type: { type: String, enum: contentTypes, required: true },
  title: { type: String, required: true },
  tags: [{ type: mongoose.Types.ObjectId, ref: 'Tag' }],
  userId: { type: mongoose.Types.ObjectId, ref: 'User', required: true },
});

const tagSchema = new mongoose.Schema({
  title: { type: String, required: true, unique: true }
});

const linkSchema = new mongoose.Schema({
  hash: { type: String, required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
});

export const user=mongoose.model('User',userschema)
export const content=mongoose.model('Content',contentSchema)
export const tag=mongoose.model('Tag',tagSchema)
export const link=mongoose.model('Link',linkSchema)

