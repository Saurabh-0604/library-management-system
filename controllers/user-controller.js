const { UserModel, BookModel } = require("../models");

// router.get('/',(req, res)=>{
//     res.status(200).json({
//         success: true,
//         data: users
//     })
// })
exports.getAllUsers = async (req, res) => {
  const users = await UserModel.find();

  if (!users || users.length === 0) {
    return res.status(404).json({
      success: false,
      message: "No Users Found",
    });
  }
  res.status(200).json({
    success: true,
    data: users,
  });
};

// router.get('/:id',(req, res)=>{

//     const {id} = req.params;
//     const user = users.find((each) => each.id === id)

//     if(!user){
//         return res.status(404).json({
//             success: false,
//             message: `User Not Found for id: ${id}`
//         })
//     }

//     res.status(200).json({
//         success: true,
//         data: user
//     })
// })
exports.getSingleUserById = async (req, res) => {
  const { id } = req.params;

  const user = await UserModel.findById(id);

  if (!user) {
    return res.status(404).json({
      success: false,
      message: `User Not Found for id: ${id}`,
    });
  }
  res.status(200).json({
    success: true,
    data: user,
  });
};

// router.post('/',(req, res) => {
//     // req.body should have following data
//     // id, name, surname, email, subscriptionType, subscriptionDate
//     const {id, name, surname, email, subscriptionType, subscriptionDate} = req.body;

//     // Check if all the required fields are provided
//     if(!id || !name || !surname || !email || !subscriptionType || !subscriptionDate){
//         return res.status(400).json({
//             success: false,
//             message: "Please provide all the required feilds"
//         })
//     }

//     // Check if the user with the same id already exists
//     const user = users.find((each) => each.id === id)
//     if(user){
//         return res.status(400).json({
//             success: false,
//             message: `User Already Exists with id: ${id}`
//         })
//     }

//     // If all the checks are passed, then create a new user and push it to the users array
//     users.push({id, name, surname, email, subscriptionType, subscriptionDate})

//     res.status(201).json({
//         succes: true,
//         message: "User Created Successfully"
//     })

// })
exports.createUser = async (req, res) => {
  const { data } = req.body;

  if (!data || Object.keys(data).length === 0) {
    return res.status(400).json({
      success: false,
      message: "Please provide data to create a new user",
    });
  }

  const user = await UserModel.create(data);

  res.status(201).json({
    success: true,
    message: "User Created Successfully",
    data: user,
  });
};

// router.put('/:id', (req, res)=>{
//     const {id} = req.params;
//     const {data} = req.body;

//     // Check if the user exist
//     const user = users.find((each) => each.id === id)
//     if(!user){
//         return res.status(404).json({
//             success: false,
//             message: `User Not Found for id: ${id}`
//         })
//     }

// // Object.assign(user, data);
// // with Spread Operator
//     const updatedUser = users.map((each)=>{
//         if(each.id === id){
//             return {
//                 ...each,
//                 ...data,
//             }
//         }
//         return each;
//     })

//     res.status(200).json({
//         success: true,
//         data: updatedUser,
//         message: "User Updated Successfully"
//     })
// })
exports.updateUserById = async (req, res) => {
    const { id } =  req.params;
    const { data } = req.body;

    const user = await UserModel.findById(id);

    if (!user) {
        return res.status(404).json({
            success: false,
            message: `User Not Found for id: ${id}`,
        });
    }
    // Update the user with the new data
    const updatedUser = await UserModel.findByIdAndUpdate(id, data, { new: true });
    res.status(200).json({
        success: true,
        data: updatedUser,
        message: "User Updated Successfully",
    });
};


// router.delete('/:id',(req, res)=>{
//     const {id} = req.params;

//     // Check if the user exist
//     const user = users.find((each) => each.id === id)
//     if(!user){
//         return res.status(404).json({
//             success: false,
//             message: `User Not Found for id: ${id}`
//         })
//     }

//     // If the user exist, then filter out the user from the users array
//     //1st approach
//     const updatedUsers = users.filter((each) => each.id !== id)

//     //2nd approach (using indexOF and splice that particular user)
//     // const index = users.indexOf(user);
//     // users.splice(index, 1);

//     res.status(200).json({
//         success: true,
//         data: updatedUsers,
//         message: "User Deleted Successfully"
//     })

// }) 
exports.deleteUserById = async (req, res) => {
    const { id } = req.params;

    const user = await UserModel.findById(id);

    if (!user) {
        return res.status(404).json({
            success: false,
            message: `User Not Found for id: ${id}`,
        });
    }

    await UserModel.findByIdAndDelete(id);
    res.status(200).json({
        success: true,
        message: "User Deleted Successfully",
    });
};

// router.get("/subscription-details/:id", (req, res) => {
//   const { id } = req.params;

//   // Find the user with the specified ID
//   const user = users.find((each) => each.id === id);
//   if (!user) {
//     return res.status(404).json({
//       success: false,
//       message: `User Not Found for id: ${id}`
//     });
//   }

//   // Extract subscription details 
//   const getDateInDays = (data = "") => {
//     let date;
//     if(data){
//         date = new Date(data);
//     }else{
//         date = new Date();
//     }
//     let days = Math.floor( data / (1000 * 60 * 60 * 24))
//     return days;
//   }

//   const subscriptionType = (date) => {
//     if(user.subscriptionType === "Basic"){
//         date = date + 90;
//     }else if(user.subscriptionType === "Standard"){
//         date = date + 180;
//     }else if(user.subscriptionType === "Premium"){
//         date = date + 365;
//     }
//     return date;
//   }

//   // Subscription Expiration Calculation
//   // January 1, 1970 UTC // milliseconds

//   let returnDate = getDateInDays(user.returnDate);
//   let currentDate = getDateInDays();
//   let subscriptionDate = getDateInDays(user.subscriptionDate);
//   let subscriptionExpiration = subscriptionType(user.subscriptionDate);

//   const data ={
//     ...user,
//     subscriptionExpired: subscriptionExpiration < currentDate,
//     subscriptonDaysLeft: subscriptionExpiration - currentDate,
//     daysLeftForExpiration: returnDate - currentDate,
//     returnDate: returnDate < currentDate ? "The book is Overdue" : returnDate,
//     fine : returnDate < currentDate ? subscriptionExpiration <=  currentDate ? 200 : 100 : 0
//    }

//   res.status(200).json({
//     success: true,
//     data: data,
//   })
  
//   });
exports.getSubscriptionDetailsById = async (req, res) => {
    const {id} = req.params;

    // Find the user with ID
    const user = await UserModel.findById(id);
    if(!user){
        return res.status(404).json({
            success: false,
            message: `User Not Found for id: ${id}`
        })
    }
    const getDateInDays = (data = "") => {
        let date;
        if(data){
            date = new Date(data);
        }else{
            date = new Date();
        }
        let days = Math.floor( date / (1000 * 60 * 60 * 24))
        return days;
    }
    const subscriptionType = (date) => {
        if(user.subscriptionType === "Basic"){
            date = date + 90;
        }else if(user.subscriptionType === "Standard"){
            date = date + 180;
        }else if(user.subscriptionType === "Premium"){
            date = date + 365;
        }
        return date;
    }

    // Subscription Expiration Calculation
    // January 1, 1970 UTC // milliseconds

    let returnDate = getDateInDays(user.returnDate);
    let currentDate = getDateInDays();
    let subscriptionDate = getDateInDays(user.subscriptionDate);
    let subscriptionExpiration = subscriptionType(user.subscriptionDate);

    const data ={
        ...user._doc,
        subscriptionExpired: subscriptionExpiration < currentDate,
        subscriptonDaysLeft: subscriptionExpiration - currentDate,
        daysLeftForExpiration: returnDate - currentDate,
        returnDate: returnDate < currentDate ? "The book is Overdue" : returnDate,
        fine : returnDate < currentDate ? subscriptionExpiration <=  currentDate ? 200 : 100 : 0
    }
    res.status(200).json({
        success: true,
        data: data,
    })
}