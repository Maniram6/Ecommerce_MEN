const { buildSchema } = require('graphql');

module.exports = buildSchema(`
  type Product {
    _id: ID!
    name: String!
    description: String!
    price: Float!
    category: String!
    image: String!
    createdAt: String!
  }

  type User {
    _id: ID!
    name: String!
    email: String!
    createdAt: String!
  }

  type AuthData {
    token: String!
    user: User!
  }

  input ProductInput {
    name: String!
    description: String!
    price: Float!
    category: String!
    image: String!
  }

  input UserInput {
    name: String!
    email: String!
    password: String!
  }

  type Query {
    products: [Product!]!
    product(id: ID!): Product
  }

  type Mutation {
    createProduct(productInput: ProductInput): Product
    createUser(userInput: UserInput): AuthData
    login(email: String!, password: String!): AuthData
  }

  schema {
    query: Query
    mutation: Mutation
  }
`);