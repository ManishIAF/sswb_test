import 'dotenv/config'
import express from 'express'

import cookieParser from 'cookie-parser';
import morgan from 'morgan';
import startDB from './database/connection.js';

const app = express();

// Body parser
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));
app.use(cookieParser());

// Development logging
if (process.env.NODE_ENV === 'development') {
    app.use(morgan('dev'));
}

app.get('/', async (req, res) => {
    try {
        return res.send({ success: true, message: `server first response from PORT ${process.env.PORT}` })
    } catch (error) {
        console.log('error : ', error)
        res.status(500).send({ success: false, message: 'server error' });
    }
});

//-----------------------------------------------------------------index Route--------------------------------------------------------------------
import routes from './routes/index.js'
//---------------------------------------------------------------------------------------------------------------------------------------------------------

//-----------------------------------------------------------------index route middleware---------------------------------------------------------------

app.use('/api/v1', routes);
//--------------------------------------------------------------------------------------------------------------------------------------------------------


//----------------------------------------------------------------- Error Handler middleware--------------------------------------------------------------

import errorHandler from './middleware/errorHandler.js';

// 404 route
app.use((req, res) => {
    res.status(404).json({
        success: false,
        status: 'fail',
        message: `Can't find ${req.originalUrl} on this server!`
    });
});

//--------------------------------------------------------------Global error handler--------------------------------------------------------------------
app.use(errorHandler);
//------------------------------------------------------------------------------------------------------------------------------------------------------

//------------------------------------------------------------------------------------------------------------------------------------------------------

//------------------------------------------------------------------------------------------------------------------------------------------------------
const PORT = process.env.PORT || 5000

app.listen(PORT, async () => {
    try {
        const { success, message } = await startDB()
        console.log(message)
        console.log(`server has started at port ${PORT}`)
    } catch (error) {
        console.log('Starting the server despite errors : ', error)
    }
})
//-----------------------------------------------------------------------------------------------------------------------------------------------------