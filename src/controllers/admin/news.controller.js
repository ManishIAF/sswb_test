import { createNewsService, deleteNewsService, getAllNewsService, getNewsByIdService, updateNewsService } from "../../services/adminServices/news.service.js";
import { Single_Image_Upload } from "../../services/fileUploadService/Image_File_Upload.service.js";
import AppError from "../../utils/appError.js";

const getAllNews = async (req, res) => {
    try {
        const { page = 1, limit = 10 } = req.query;

        const data = await getAllNewsService({ page, limit });

        res.status(200).json(data);
    } catch (err) {
        res.status(500).json({ message: 'Failed to fetch news' });
    }
};

const createNews = async (req, res, next) => {
    try {

        const imageFile = req.file;
        const { title, description, publisher, link } = req.body;

        if (!imageFile) {
            throw new AppError('image is required', 400);
        }

        const image = await Single_Image_Upload(imageFile, 'news')

        const news = await createNewsService({
            image,
            title,
            description,
            publisher,
            link
        });

        res.status(201).json({
            success: true,
            message: 'News created successfully',
            data: news
        });

    } catch (error) {
        next(error)
    }
}

const getNewsById = async (req, res, next) => {
    try {

        const { id } = req.params;

        if (!id) {
            throw new AppError('news id is required', 400);
        }

        const news = await getNewsByIdService(id);

        if (!news) {
            throw new AppError('news not found', 404);
        }

        res.status(200).json({
            success: true,
            message: 'News fetched successfully',
            data: news
        });
    } catch (error) {
        next(error)
    }
}

const updateNews = async (req, res, next) => {
    try {

        const { id } = req.params;
        console.log('id : ', id)
        console.log('req.body : ', req.body)
        // const { title, description, publisher, link } = req.body;

        const imageFile = req.file;

        const updateData = {};

        if (req.body.title) {
            updateData.title = req.body.title;
        }

        if (req.body.description) {
            updateData.description = req.body.description;
        }

        if (req.body.publisher) {
            updateData.publisher = req.body.publisher;
        }

        if (req.body.link) {
            updateData.link = req.body.link;
        }

        if (imageFile) {
            const image = await Single_Image_Upload(imageFile, 'news');
            updateData.image = image;
        }

        if (!id) {
            throw new AppError('news id is required', 400);
        }

        const news = await updateNewsService(id, updateData);

        if (!news) {
            throw new AppError('news not found', 404);
        }

        res.status(200).json({
            success: true,
            message: 'News updated successfully',
            data: news
        });
    } catch (error) {
        next(error)
    }
}

const deleteNews = async (req, res, next) => {
    try {
        const news = await deleteNewsService(req.params.id);
        res.status(200).json({
            success: true,
            message: 'News deleted successfully',
            data: news
        });
    } catch (error) {
        next(error)
    }
}

export { getAllNews, getNewsById, createNews, updateNews, deleteNews }