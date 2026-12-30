import { Col } from "react-bootstrap";

export const ProjectCard = ({ title, description, imgUrl , url, imgProps}) => {
  return (
    <Col size={12} sm={6} md={4}>
      <div className="proj-imgbx">
        <img loading="lazy" {...imgProps} src={imgUrl} alt ="" />
        <div className="proj-txtx">
        <a href={url}><h4>{title}</h4></a>
          <span>{description}</span>
        </div>
      </div>
    </Col>
  )
}
