const Products = require('../models/productsModel');
const httpError = require('../models/errorModel');

const getAllProductsStatic = async (req, res, next) => {
    const products = await Products.find({ price : { $gt: 20 } , rating : { $gt: 4.6} }).sort('price').select('name price company');
    res.status(200).json({ nbHits: products.length, products });
}

const getAllProducts = async (req, res, next) => {
    const { featured, company, name, sort, fields, numericFilters } = req.query;
    const queryObject = {};
    if( featured ) {
        queryObject.featured = featured === 'true' ? true : false;
    }
    if( company ) {
        queryObject.company = company;
    }
    if( name ) {
        queryObject.name = { $regex: name, $options: 'i' };
    }
    if( numericFilters ) {
        const operatorMap = {
            '>': '$gt',
            '>=': '$gte',
            '=': '$eq',
            '<': '$lt',
            '<=': '$lte'
        };
        const regEx = /\b(>|>=|=|<|<=)\b/g;
        let filters = numericFilters.replace(regEx, (match) => `-${operatorMap[match]}-`);
        const options = ['price', 'rating'];
        filters = filters.split(',').forEach((item) => {
            const [field, operator, value] = item.split('-');
            if( options.includes(field) ){
                queryObject[field] = { [operator]: Number(value) };
            }
        });
    }

    let result = Products.find(queryObject);
    if( sort ){
        let sortList = sort.split(',').join(' ');
        result = result.sort(sortList);
    } else {
        result = result.sort('createdAt');
    }
    if( fields ){
        let fieldsList = fields.split(',').join(' ');
        result = result.select(fieldsList);
    }
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const skip = ( page - 1 ) * limit;
    result = result.skip(skip).limit(limit);

    const products = await result;
    res.status(200).json({nbHits: products.length, products});
}

module.exports = { getAllProducts, getAllProductsStatic };

