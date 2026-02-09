import NewsModel from "../models/news.model.js";

const getAllNews = async () => {
    const news = await NewsModel.find();
    return news;
}

const getNewsById = async (newsId) => {
    const news = await NewsModel.findById(newsId);
    return news;
}

const createNews = async (newsData) => {
    const news = new NewsModel(newsData);
    await news.save();
    return news;
}

const updateNews = async (newsId, updateData) => {
    const news = await NewsModel.findByIdAndUpdate(newsId, updateData, { new: true });
    return news;
}

const deleteNews = async (newsId) => {
    const news = await NewsModel.findByIdAndDelete(newsId);
    return news;
}



export { createNews, updateNews, deleteNews, getNewsById, getAllNews }