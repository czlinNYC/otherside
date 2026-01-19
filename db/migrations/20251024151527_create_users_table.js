/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {
    return knex.schema
        .createTable('authors', function(table) {
            table.increments('id').primary(); 
            table.string('name').notNullable(); 
            table.timestamps(true, true);
        })
        .createTable('articles', function(table) {
            table.increments('id').primary(); 
            table.string('slug').unique().notNullable();
            table.string('title').notNullable(); 
            table.string('desc').notNullable(); 
            table.text('content'); 
            table.integer('author_id')
                .unsigned() 
                .notNullable()
                .references('id')
                .inTable('authors') 
                .onDelete('CASCADE'); 

            table.string('thumb_s'); 
            table.string('thumb');     
            table.string('thumb_f'); 
            table.timestamps(true, true); 
        });
};

exports.down = function(knex) {
    return knex.schema
        .dropTable('articles')
        .dropTable('authors');
};