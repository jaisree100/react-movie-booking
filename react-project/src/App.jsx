const egArr=[
  {id:0,name:"John Doe",age:30,email:"john.doe@example.com",profession:"Engineer"},
  {id:1,name:"Jane Smith",age:25,email:"jane.smith@example.com",profession:"Designer"},
  {id:2,name:"Bob Johnson",age:35,email:"bob.johnson@example.com",profession:"Manager"},
  {id:3,name:"Alice Brown",age:28,email:"alice.brown@example.com",profession:"Developer"},
  {id:4,name:"Charlie Wilson",age:32,email:"charlie.wilson@example.com",profession:"Analyst"},
  {id:5,name:"Diana Davis",age:27,email:"diana.davis@example.com",profession:"Consultant"},
  {id:6,name:"Eve Green",age:31,email:"eve.green@example.com",profession:"HR Specialist"},
  {id:7,name:"Frank White",age:29,email:"frank.white@example.com",profession:"Sales Associate"},
  {id:8,name:"Grace Lee",age:26,email:"grace.lee@example.com",profession:"Marketing Coordinator"},
  {id:9,name:"Henry Clark",age:33,email:"henry.clark@example.com",profession:"Finance Analyst"}
 ]

function App() {
  const listItems=egArr.map(person=><article key={person.id}>
  <h2>{person.name}</h2>
  <p>Age: {person.age}</p>
  <p>Email: {person.email}</p>
  <p>Profession: {person.profession}</p>
  </article>)
  return (
    <div>
      {listItems}
    </div>
  )
}

export default App
