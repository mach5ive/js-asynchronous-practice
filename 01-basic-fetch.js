async function getTodoData() {
  console.log("1. Request starting...")
  
  try {
    const p = document.getElementById('response-text')
    const response = await fetch('https://jsonplaceholder.typicode.com/todos/1');
    const data = await response.json();

    console.log("2. Data loaded!")
    console.log(data);
    console.log('3. Everything finished normally.')
        
    if (p && data) {
      p.innerHTML = (`Id is: ${data.id} <br> and title: ${data.title}`)
    }
  }
    catch (error) {
      console.log(`Something went wrong. Error code is: ${error}`)
    }
}

getTodoData();

async function bringData() {
  try{
    console.log('Function started.')
    const response = await fetch ('https://jsonplaceholder.typicode.com/todos/5')
    const data = await response.json()
    console.log(data)
    
  }
  catch (error) {
    console.log('Something went wrong.', error)
  }
}

bringData();