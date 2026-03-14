import React,{useEffect,useState} from "react";

function UserList(){

 const [users,setUsers] = useState([]);
 const [loading,setLoading] = useState(true);
 const [error,setError] = useState(null);

 useEffect(()=>{

  fetch("https://jsonplaceholder.typicode.com/users")
  .then(res => res.json())
  .then(data =>{
    setUsers(data);
    setLoading(false);
  })
  .catch(()=>{
    setError("Failed to fetch users");
    setLoading(false);
  });

 },[]);

 if(loading) return <h3>Loading...</h3>;
 if(error) return <h3>{error}</h3>;

 return(
   <div>

   <h2>Users API</h2>

   {users.map(user =>(

     <div key={user.id}>
      <p><b>Name:</b> {user.name}</p>
      <p><b>Email:</b> {user.email}</p>
      <p><b>Phone:</b> {user.phone}</p>
      <hr/>
     </div>

   ))}

   </div>
 );

}

export default UserList;