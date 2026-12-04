import $ from 'jquery'

// Set up the legacy global before Bootstrap registers its optional jQuery API.
Object.assign(window, { $, jQuery: $ })
