type Action={
    type:string,
    payload:any
}

const initialState={
    user:[
        {
            id:1,
            name:"Hoang",
            email:"Hoang@gmail.com"
        },
        {
            id:2,
            name:"Diep Thien",
            email:"Diepthien@gmail.com"
        }
    ]
}

 export const reducerUser=(state=initialState,action:Action)=>{
    switch (action.type) {
        case "ADD":
            console.log("Case thêm sinh viên");
            break;
    
        default:
            return state;
            break;
    }
}