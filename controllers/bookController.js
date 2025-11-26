// logic is done here

const Book = require('../models/Book')

// createBook 
const createBook = async (req, res) => {
    try {
        const book = await Book.create(req.body)
        res.status(200).json(book)
    } catch (error) {
        res.status(400).json({error: error.message})
    }
}

// get all bbooks
const getAllBooks = async (req, res) => {
    try {
        const books = await Book.find()
        res.send(books)
    } catch (error) {
        res.status(500).json({error: error.message})
    }
}

const getBookById = async (req, res) => {
    try {
        const book = await Book.findById(req.params.id)
        if (!book) return res.status(404).json({error: "Book Not Found"})
        res. json(book)
    } catch (error) {
        res.status(500).json({error: error.message})
    }
}

const deleteBook = async (req, res) => {
    try {
        const deleted = await Book.findByIdAndDelete(req.params.id)
        if(!deleted) return res.status(404).json({message: "Book not found"})
        res.json({message: `Deleted Book ${deleted.title}`})
} catch (error) {
    res.status(400).json({message: "Invalid ID"})
}
}

const updateBook = async (req, res) => {
    try {
        const updatedBook = await Book.findByIdAndUpdate(req.params.id, req.body, {new: true}
        )
        if(!updatedBook) return res.status(400).json({error: "Book Not Found"})
            res.json(updatedBook)
    } catch (error) {
        res.status(400).json({error: error.message})
    }
}
module.exports = {createBook, getAllBooks, getBookById, deleteBook, updateBook}