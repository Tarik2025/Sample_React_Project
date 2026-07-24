import ArticlePage from "./ArticlePage";
import { Link } from "react-router-dom";
import articles from "../Article-Content";
let ArticleList=()=>{
    return(
        <>
        {articles.map((a) => (
  <div key={a.id}>
    <Link to={`/articles/${a.name}`}>
      <h3>{a.title}</h3>
    </Link>
    <p>{a.content[0].substring(0, 150)}...</p>
  </div>
))}
        </>
    )
}
export default ArticleList;