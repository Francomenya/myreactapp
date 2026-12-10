import React, { useState } from 'react'

const Secondcomponent = () => {
  const [number,setNumber] = useState(10)
  return (
    <div>
      <h3>welcome to my third component</h3>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus delectus tenetur dicta laboriosam veritatis assumenda illo dolorem quasi dolore fuga temporibus modi totam maiores deserunt necessitatibus magnam corporis, aliquid labore sint officia natus nobis. Repudiandae vitae inventore fugiat eveniet possimus laudantium, neque rem doloremque id qui praesentium alias eligendi ducimus mollitia, exercitationem eum similique earum maiores quia at reprehenderit nemo.</p>
      <h3>my number is {number}</h3>
      <button onClick={()=> setNumber(20)}>click to change number</button>
    </div>
  )
}

export default Secondcomponent
