console.log('#14. JavaScript homework example file')

const BASE_URL = "https://jsonplaceholder.typicode.com";

async function getData(segment) {
  try {
    const response = await fetch(BASE_URL + segment);

    if (response.ok) {
      const data = await response.json();
      console.log(data);
      return data;
    } else {
      return response.status;
    }

  } catch (error) {
    console.error(error);
    return error.message;
  }
}


async function postData(segment, data) {
  try {
    const response = await fetch(BASE_URL + segment, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });

    if (response.ok) {
      const result = await response.json();
      console.log(result);
      return result;
    } else {
      const error = `Error: ${response.status}`;
      console.log(error);
      return error;
    }

  } catch (error) {
    console.error(error);
    return error.message;
  }
}


async function putData(id, data) {
  try {
    const response = await fetch(`${BASE_URL}/posts/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });

    if (response.ok) {
      const result = await response.json();
      console.log(result);
      return result;
    } else {
      const error = `Error: ${response.status}`;
      console.log(error);
      return error;
    }

  } catch (error) {
    console.error(error);
    return error.message;
  }
}


async function patchData(id, data) {
  try {
    const response = await fetch(`${BASE_URL}/posts/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });

    if (response.ok) {
      const result = await response.json();
      console.log(result);
      return result;
    } else {
      const error = `Error: ${response.status}`;
      console.log(error);
      return error;
    }

  } catch (error) {
    console.error(error);
    return error.message;
  }
}


async function deleteData(id) {
  try {
    const response = await fetch(`${BASE_URL}/posts/${id}`, {
      method: "DELETE"
    });

    if (response.ok) {
      console.log(`Post with id ${id} has been successfully deleted.`);
      return true;
    } else {
      console.log(`Failed to delete post with id ${id}. Status: ${response.status}`);
      return response.status;
    }

  } catch (error) {
    console.log(`Error during deletion: ${error.message}`);
    return error.message;
  }
}