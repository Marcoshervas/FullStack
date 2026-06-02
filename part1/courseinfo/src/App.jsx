const Hello = (props) => {
  return (
    <div>
      <p>Hello {props.name}, tienes {props.age} años</p>
    </div>
  )
}
const App = () => {
  const name = 'Marcos'
  const age = 30
  return (
    <div>
      <Hello name={name} age={age} />
    </div>
  )
}

export default App