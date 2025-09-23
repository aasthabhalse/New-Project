export default function Card({title,description,link,imgLink}){
    return(
        <div className="card">
          <h3>{title}</h3>
          <img src={imgLink}/>
          <p>{description}</p>
          <a href={link}> Learn More</a>
        </div>
    )
}  
