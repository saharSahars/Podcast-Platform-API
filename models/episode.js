import { DataTypes } from 'sequelize';
import sequelize from '../database/db.js';
import Podcast from './podcast.js';

const Episode = sequelize.define('Episode', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false
  },
  duration: {
    type: DataTypes.INTEGER, 
    allowNull: false
  },
  publishDate: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
}, {
  timestamps: true
});

Podcast.hasMany(Episode, { foreignKey: 'podcastId', as: 'episodes', onDelete: 'CASCADE' });
Episode.belongsTo(Podcast, { foreignKey: 'podcastId', as: 'podcast' });

export default Episode;