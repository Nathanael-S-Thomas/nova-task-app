require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/nova_tasks';

mongoose.connect(MONGODB_URI).then(() => console.log('MongoDB connected')).catch(err => console.error('MongoDB connection error:', err.message));

const userSchema = new mongoose.Schema({ name: {type:String, required:true, trim:true}, email: {type:String, required:true, unique:true, lowercase:true, trim:true}, password: {type:String, required:true} }, {timestamps:true});
const taskSchema = new mongoose.Schema({ userId: {type:mongoose.Schema.Types.ObjectId, ref:'User', required:true}, title: {type:String, required:true, trim:true, maxlength:160}, description: {type:String, default:'', maxlength:1000}, priority: {type:String, enum:['Low','Medium','High'], default:'Medium'}, dueDate: {type:String, default:''}, completed: {type:Boolean, default:false} }, {timestamps:true});
const User = mongoose.model('User', userSchema);
const Task = mongoose.model('Task', taskSchema);

app.use(express.json({limit:'20kb'}));
app.use(express.urlencoded({extended:false}));
app.use(session({ secret:process.env.SESSION_SECRET || 'development-secret-change-me', resave:false, saveUninitialized:false, store:MongoStore.create({mongoUrl:MONGODB_URI}), cookie:{httpOnly:true, sameSite:'lax', maxAge:7*24*60*60*1000} }));
app.use(express.static(path.join(__dirname,'public')));

const auth = (req,res,next) => req.session.userId ? next() : res.status(401).json({error:'Please login to continue.'});

app.post('/api/register', async (req,res) => {
  try {
    const {name,email,password} = req.body;
    if (!name || !email || !password) return res.status(400).json({error:'Please fill in all fields.'});
    if (name.trim().length < 2) return res.status(400).json({error:'Name must contain at least 2 characters.'});
    if (password.length < 8) return res.status(400).json({error:'Password must be at least 8 characters.'});
    const normalized = email.trim().toLowerCase();
    if (await User.findOne({email:normalized})) return res.status(409).json({error:'An account with this email already exists.'});
    const user = await User.create({name:name.trim(), email:normalized, password:await bcrypt.hash(password,12)});
    req.session.userId = user._id;
    res.status(201).json({user:{name:user.name,email:user.email}});
  } catch(err) { res.status(500).json({error:'Could not create account.'}); }
});
app.post('/api/login', async (req,res) => {
  try {
    const {email,password} = req.body;
    const user = await User.findOne({email:(email||'').trim().toLowerCase()});
    if (!user || !await bcrypt.compare(password||'',user.password)) return res.status(401).json({error:'Invalid email or password.'});
    req.session.userId = user._id;
    res.json({user:{name:user.name,email:user.email}});
  } catch(err) { res.status(500).json({error:'Could not login.'}); }
});
app.post('/api/logout',(req,res)=>req.session.destroy(()=>res.clearCookie('connect.sid').json({message:'Logged out'})));
app.get('/api/me',auth,async(req,res)=>{const u=await User.findById(req.session.userId).select('name email'); if(!u) return res.status(401).json({error:'Session expired'}); res.json({user:u});});
app.get('/api/tasks',auth,async(req,res)=>{try{res.json(await Task.find({userId:req.session.userId}).sort({createdAt:-1}));}catch(e){res.status(500).json({error:'Could not load tasks.'});}});
app.post('/api/tasks',auth,async(req,res)=>{try{const {title,description,priority,dueDate}=req.body;if(!title||!title.trim())return res.status(400).json({error:'Task title is required.'}); const task=await Task.create({userId:req.session.userId,title:title.trim(),description:description||'',priority:['Low','Medium','High'].includes(priority)?priority:'Medium',dueDate:dueDate||''});res.status(201).json(task);}catch(e){res.status(500).json({error:'Could not create task.'});}});
app.patch('/api/tasks/:id',auth,async(req,res)=>{try{const allowed={};['title','description','priority','dueDate','completed'].forEach(k=>{if(req.body[k]!==undefined)allowed[k]=req.body[k]});if(allowed.priority&&!['Low','Medium','High'].includes(allowed.priority))return res.status(400).json({error:'Invalid priority.'});if(allowed.title!==undefined&&!allowed.title.trim())return res.status(400).json({error:'Title cannot be empty.'});const t=await Task.findOneAndUpdate({_id:req.params.id,userId:req.session.userId},allowed,{new:true,runValidators:true});if(!t)return res.status(404).json({error:'Task not found.'});res.json(t);}catch(e){res.status(500).json({error:'Could not update task.'});}});
app.delete('/api/tasks/:id',auth,async(req,res)=>{try{const t=await Task.findOneAndDelete({_id:req.params.id,userId:req.session.userId});if(!t)return res.status(404).json({error:'Task not found.'});res.json({message:'Task deleted'});}catch(e){res.status(500).json({error:'Could not delete task.'});}});
app.get('*',(req,res)=>res.sendFile(path.join(__dirname,'public','index.html')));
app.listen(PORT,()=>console.log(`Nova running at http://localhost:${PORT}`));
