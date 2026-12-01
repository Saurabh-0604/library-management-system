# library-management-system

    This isa library managemennt API backend for the management of users and the books

# Routes and Endpoints

## /users
GET: Get all the list of users in the system
POST: Create/Register a new user

## /users/{id}
GET: Get a user by their ID
PUT: Updating a user by ther ID (for smaller change)
DELETE: Deleting a user by their ID (Check if the user still have an issued book) && {is there fiane/penaty to be collected}

## /users/subscription-details/{id}
GET: Get a user subscripion details by their ID
    >> Date of Subscription
    >> Valid till ?
    >> Fineif any?



## /books
GET: Get all the books in the system
POST: Add a new book to the system

## /books/{id}
GET: Get a book by its ID
PUT: Update a book by its ID
DELETE: Delete a book by its ID

## /books/issued
GET: Get allthe issued books

## /books/issued/withFine
GET: Get all issued books with their fine amount


### Subscription Type
    >> Basic (3months)
    >> Standard (6 months)
    >> Premium (12 months)

> > If a user missed the renewal data, then user should be collected with ₹100
> > If a user misses his subscription, then user is expected to pay ₹100
> > If a user misses both renewal & subscribtion, then the collected amount should be ₹200

## Commands:
npm init
npm i express
npm i nodemon  --save-dev

npm run dev --> to start to appln

To restore node_module and package-lock.json --> npm i

