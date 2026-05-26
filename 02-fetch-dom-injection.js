async function bringData() {
  try{
    console.log('Function started.')
    const p = document.querySelector('p')
    const response = await fetch ('https://jsonplaceholder.typicode.com/users/1')
    const data = await response.json()
    console.log(`User name is: ${data.name}
      and email is: ${data.email}`)
      if (p && data) {
        p.innerHTML = `Name is: ${data.name} with email: ${data.email}`
      }
  }
  catch (error) {
    console.log('Something went wrong.', error)
  }
}

bringData();