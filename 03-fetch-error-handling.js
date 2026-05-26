async function bringData() {
  try{
    const p = document.querySelector('p')

    console.log('Function started.')
    const response = await fetch ('https://jsonplaceholder.typicode.com/todooooos/1')

    if(!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`)
    }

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