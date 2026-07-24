import express from 'express'
const app=express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


const articleInfo=[
    {
        articleName:'react-router',upvotes:0,comments:[]
    },
    {
        articleName:'react-hooks',upvotes:0, comments:[]
        },
    {
        articleName:'react-state',upvotes:0, comments:[]
    }
]

app.get('/',(req,res)=>{
    res.send('server is ready')
})  

app.post('/api/articles/:name/upvote',(req,res)=>{
    const article=articleInfo.find(a=>a.articleName===req.params.name);
      if (!article) {   return res.status(404).send('Article not found');  }
    article.upvotes+=1;
    res.send(`sucess! the article ${req.params.name} now has {article.upvotes} upvotes}`)
})
app.post('/api/articles/:name/add-comment',(req, res)=>{
    const article=articleInfo.find(a=>a.articleName===req.params.name);
        console.log('Headers:', req.headers);    console.log('Body:', req.body);
      if (!article) {   return res.status(404).send('Article not found');  }
    const {name}=req.params;
    const {postedby,comment}=req.body;
    article.comments.push({postedby,comment});
    res.json(article);
} )
app.listen(5000, ()=>{
    console.log('server at http://localhost:5000')
})
