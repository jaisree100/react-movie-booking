const userLists=[
    {id:1,username:"john",role:"admin",isActive:true},
    {id:2,username:"jane",role:"user",isActive:false},
    {id:3,username:"bob",role:"admin",isActive:false},
    {id:4,username:"alice",role:"user",isActive:true}
]
export default function Userlist(){
    const activeUsers=userLists.filter(user => user.isActive===false)
    const listItems=activeUsers.map(user =>
        <li key={user.id}>
        <p>{user.username} - {user.role}</p>
        </li>
    )
    return(
        <div>
            <ul>{listItems}</ul>
        </div>
    )
}