import NewsModel from "../../models/news.model.js";
import AppError from "../../utils/appError.js";

const getAllNewsService = async ({ page = 1, limit = 10 }) => {
    const pageNum = Math.max(1, Number(page));
    const limitNum = Math.max(1, Number(limit));
    const skip = (pageNum - 1) * limitNum;

    console.log({ pageNum, limitNum, skip });

    const [results, totalResults] = await Promise.all([
        NewsModel.find({})
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limitNum),
        NewsModel.countDocuments(),
    ]);

    return {
        results,
        totalResults,
        currentPage: pageNum,
        totalPages: Math.ceil(totalResults / limitNum),
    };
};



const getNewsByIdService = async (newsId) => {
    try {
        const news = await NewsModel.findById(newsId);
        return news;
    } catch (error) {
        throw error;
    }
}

const createNewsService = async (newsData) => {
    try {
        const { image, title, description, publisher, link } = newsData;

        const news = await NewsModel.create({
            image,
            title,
            description,
            publisher,
            link
        });

        return news;
    } catch (error) {
        throw error;
    }
}

const updateNewsService = async (newsId, updateData) => {
    try {
        const news = await NewsModel.findByIdAndUpdate(newsId, updateData, { new: true });
        return news;
    } catch (error) {
        throw error;
    }
}

const deleteNewsService = async (newsId) => {
    try {

        if (!newsId) {
            throw new AppError('news id is required', 400);
        }
        const news = await NewsModel.findByIdAndDelete(newsId);

        if (!news) {
            throw new AppError('news not found', 404);
        }

        return news;

    } catch (error) {
        throw error;
    }
}


export { getAllNewsService, getNewsByIdService, createNewsService, updateNewsService, deleteNewsService }