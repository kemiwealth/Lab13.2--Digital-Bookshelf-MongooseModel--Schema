

const mongoose = require('mongoose')
const express = require('express')

const  bookSchema = new mongoose.Schema({
    title:{
        type: String,
        required: true,
        trim: true
    },
    author: {
        type: String,
        required: true,
        trim: true
    },
    isbn: {
        type: String,
        unique: true
    },
    publishedDate: {
        type: Date
    },
    instock: {
        type: Boolean,
        default: true
    }

    
})

module.exports = mongoose.model("Book", bookSchema)