function Card({ title, description, image }) {
  return (
    <div className="card">
      <img src={image} alt={title} />
      <h4>{title}</h4>
      <p>{description}</p>
      <button>Посмотреть</button>
    </div>
  );
}

function Skills() {
  const description = "Внешне фото было удивительно Живописным. Машина, это произведение искусства 1960 года.";
  const image = "src/assets/Rectangle 15 (1).png";

  return (
    <section className="skills" id="skills">
      <h2>Мои работы</h2>
      <div className="card-grid">
        {Array.from({ length: 10 }).map((_, i) => (
          <Card key={i} title="Чиланзар" description={description} image={image} />
        ))}
      </div>
    </section>
  );
}

export default Skills;