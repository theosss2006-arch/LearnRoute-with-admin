/**
 * Database Connection Utility
 * Central point for all database connections and operations
 */

const mongoose = require('mongoose');

class Database {
    constructor() {
        this.isConnected = false;
    }

    /**
     * Connect to MongoDB
     */
    async connect() {
        if (this.isConnected) {
            console.log('⚠️  Already connected to database');
            return;
        }

        try {
            const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/learnroute';
            
            console.log('🔄 Connecting to MongoDB...');
            
            const conn = await mongoose.connect(mongoUri, {
                useNewUrlParser: true,
                useUnifiedTopology: true,
                retryWrites: true,
                maxPoolSize: 10
            });

            this.isConnected = true;
            
            console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
            console.log(`📦 Database: ${conn.connection.db.databaseName}`);
            
            return conn;
        } catch (error) {
            console.error(`❌ Database connection error: ${error.message}`);
            console.error('Make sure MongoDB is running and MONGODB_URI is correct in .env');
            process.exit(1);
        }
    }

    /**
     * Disconnect from MongoDB
     */
    async disconnect() {
        if (!this.isConnected) {
            return;
        }

        try {
            await mongoose.disconnect();
            this.isConnected = false;
            console.log('✅ MongoDB Disconnected');
        } catch (error) {
            console.error(`❌ Disconnect error: ${error.message}`);
        }
    }

    /**
     * Get connection status
     */
    getStatus() {
        return {
            isConnected: this.isConnected,
            connectionState: mongoose.connection.readyState,
            host: mongoose.connection.host,
            database: mongoose.connection.db?.databaseName
        };
    }

    /**
     * Get mongoose instance
     */
    getMongoose() {
        return mongoose;
    }

    /**
     * Clear all data (development only)
     */
    async clearAll() {
        if (process.env.NODE_ENV === 'production') {
            throw new Error('Cannot clear data in production');
        }

        try {
            const collections = mongoose.connection.collections;
            for (const key in collections) {
                await collections[key].deleteMany({});
            }
            console.log('✅ All collections cleared');
        } catch (error) {
            console.error(`❌ Error clearing collections: ${error.message}`);
        }
    }
}

// Export singleton instance
module.exports = new Database();
