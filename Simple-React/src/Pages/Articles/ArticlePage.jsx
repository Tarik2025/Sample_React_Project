import { useParams } from "react-router-dom";
import articles from "../Article-Content";
import NotFound from "../NotFound";
let ArticlePage=({number})=>
{
    let {name}=useParams();
    const article=articles.find(article=>article.name===name);
    console.log(article);
    if (!article) { return <NotFound/> }
    return(
        <>
        <h1>This is Article page {number}</h1>
        <h2>{article.title}</h2>
        <p>{article.author}</p>
        <h3>{article.content.map(p=><p key={p}>{p}</p>)}</h3>
        </>
    )
}

export default ArticlePage;