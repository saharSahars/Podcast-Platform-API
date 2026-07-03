/// run this on visoual studio coode

using System;
using System.Collections.Generic;
using System.Data.Common;
using System.Data.SqlClient;
using System.Linq;
using System.Security.Cryptography.X509Certificates;
using System.Text;
using System.Threading.Tasks;
using System.Xml.Linq;


namespace createPodcastDB
{
    internal class Program
    {
        static string serverConn = "Server=localhost\\SQLEXPRESS;Integrated Security=SSPI";
        static string dbConn = "Server=localhost\\SQLEXPRESS;Database=PodcastDB;Integrated Security=SSPI";

        static void Main(string[] args)
        {
            while (true)
            {
                Console.WriteLine("==============================================");
                Console.WriteLine("1. Create PodcastDB");
                Console.WriteLine("2. Insert Data");
                Console.WriteLine("3. Exit");
                Console.WriteLine("==============================================");
                Console.Write("Choose option: ");

                int choice = int.Parse(Console.ReadLine());

                switch (choice)
                {
                    case 1:
                        CreateDB();
                        break;

                    case 2:
                        InsertData();
                        break;

                    case 3:
                        Console.WriteLine("Goodbye");
                        return;
                }

                Console.WriteLine("Press any key");
                Console.ReadLine();
                Console.Clear();
            }
        }

        static void CreateDB()
        {
            try
            {
                using (SqlConnection conn = new SqlConnection(serverConn))
                {
                    conn.Open();
                    SqlCommand cmd = conn.CreateCommand();

                    cmd.CommandText =
                        "IF NOT EXISTS (SELECT name FROM sys.databases WHERE name = 'PodcastDB')" +
                        "BEGIN " +
                        "CREATE DATABASE PodcastDB; " +
                        "END";

                    cmd.ExecuteNonQuery();
                    Console.WriteLine("PodcastDB created successfully.");
                }
            }
            catch (Exception ex)
            {
                Console.WriteLine("Error creating database: " + ex.Message);
            }
        }

        static void InsertData()
        {
            try
            {
                using (SqlConnection conn = new SqlConnection(dbConn))
                {
                    conn.Open();
                    SqlCommand cmd = conn.CreateCommand();

                    // USERS
                    cmd.CommandText =
                        "INSERT INTO Users (username,email,password,role,createdAt,updatedAt) VALUES" +
                        "('Ali','ali1@gmail.com','123456','user',GETDATE(),GETDATE())," +
                        "('Sara','sara1@gmail.com','123456','user',GETDATE(),GETDATE())," +
                        "('Omar','omar1@gmail.com','123456','user',GETDATE(),GETDATE())," +
                        "('Lina','lina1@gmail.com','123456','user',GETDATE(),GETDATE())," +
                        "('Khaled','khaled1@gmail.com','123456','admin',GETDATE(),GETDATE())," +
                        "('Nour','nour1@gmail.com','123456','user',GETDATE(),GETDATE())," +
                        "('Yara','yara1@gmail.com','123456','user',GETDATE(),GETDATE())," +
                        "('Mohamed','mohamed1@gmail.com','123456','user',GETDATE(),GETDATE())," +
                        "('Hassan','hassan1@gmail.com','123456','user',GETDATE(),GETDATE())," +
                        "('Rana','rana1@gmail.com','123456','user',GETDATE(),GETDATE())," +
                        "('Tamer','tamer1@gmail.com','123456','user',GETDATE(),GETDATE())," +
                        "('Mona','mona1@gmail.com','123456','user',GETDATE(),GETDATE())," +
                        "('Fadi','fadi1@gmail.com','123456','user',GETDATE(),GETDATE())," +
                        "('Heba','heba1@gmail.com','123456','user',GETDATE(),GETDATE())," +
                        "('Ziad','ziad1@gmail.com','123456','user',GETDATE(),GETDATE())," +
                        "('Reem','reem1@gmail.com','123456','user',GETDATE(),GETDATE())," +
                        "('Sami','sami1@gmail.com','123456','user',GETDATE(),GETDATE())," +
                        "('Dina','dina1@gmail.com','123456','user',GETDATE(),GETDATE())," +
                        "('Bassam','bassam1@gmail.com','123456','user',GETDATE(),GETDATE())," +
                        "('Jana','jana1@gmail.com','123456','user',GETDATE(),GETDATE());";

                    cmd.ExecuteNonQuery();
                    Console.WriteLine("Users inserted.");

                    // PODCASTS
                    cmd.CommandText =
                        "INSERT INTO Podcasts (title,host,genre,createdAt,updatedAt) VALUES" +
                        "('Tech Talk','Ali','Technology',GETDATE(),GETDATE())," +
                        "('Health Life','Sara','Health',GETDATE(),GETDATE())," +
                        "('Gaming World','Omar','Gaming',GETDATE(),GETDATE())," +
                        "('Business Mind','Lina','Business',GETDATE(),GETDATE())," +
                        "('AI Future','Khaled','Technology',GETDATE(),GETDATE())," +
                        "('Sports Daily','Nour','Sports',GETDATE(),GETDATE())," +
                        "('Travel Time','Yara','Travel',GETDATE(),GETDATE())," +
                        "('Coding Corner','Mohamed','Programming',GETDATE(),GETDATE())," +
                        "('History Facts','Hassan','Education',GETDATE(),GETDATE())," +
                        "('Music Vibes','Rana','Music',GETDATE(),GETDATE())," +
                        "('Crypto Talk','Tamer','Finance',GETDATE(),GETDATE())," +
                        "('Startup Stories','Mona','Business',GETDATE(),GETDATE())," +
                        "('Science Lab','Fadi','Science',GETDATE(),GETDATE())," +
                        "('Movies Review','Heba','Entertainment',GETDATE(),GETDATE())," +
                        "('Fitness Pro','Ziad','Health',GETDATE(),GETDATE())," +
                        "('Design Studio','Reem','Design',GETDATE(),GETDATE())," +
                        "('Mindset Growth','Sami','Self-Development',GETDATE(),GETDATE())," +
                        "('Arabic Podcast','Dina','Culture',GETDATE(),GETDATE())," +
                        "('World News','Bassam','News',GETDATE(),GETDATE())," +
                        "('Daily Talk','Jana','Lifestyle',GETDATE(),GETDATE());";

                    cmd.ExecuteNonQuery();
                    Console.WriteLine("Podcasts inserted.");

                    // EPISODES
                    cmd.CommandText =
                        "INSERT INTO Episodes (title,duration,publishDate,podcastId,createdAt,updatedAt) VALUES" +
                        "('Intro to Tech',30,GETDATE(),1,GETDATE(),GETDATE())," +
                        "('Health Tips',25,GETDATE(),2,GETDATE(),GETDATE())," +
                        "('Gaming News',40,GETDATE(),3,GETDATE(),GETDATE())," +
                        "('Business Basics',35,GETDATE(),4,GETDATE(),GETDATE())," +
                        "('AI Explained',45,GETDATE(),5,GETDATE(),GETDATE())," +
                        "('Sports Update',20,GETDATE(),6,GETDATE(),GETDATE())," +
                        "('Travel Guide',50,GETDATE(),7,GETDATE(),GETDATE())," +
                        "('Learn C#',60,GETDATE(),8,GETDATE(),GETDATE())," +
                        "('History Episode',55,GETDATE(),9,GETDATE(),GETDATE())," +
                        "('Top Music',30,GETDATE(),10,GETDATE(),GETDATE())," +
                        "('Crypto Trends',40,GETDATE(),11,GETDATE(),GETDATE())," +
                        "('Startup Ideas',45,GETDATE(),12,GETDATE(),GETDATE())," +
                        "('Science Facts',35,GETDATE(),13,GETDATE(),GETDATE())," +
                        "('Movie Review',25,GETDATE(),14,GETDATE(),GETDATE())," +
                        "('Fitness Guide',30,GETDATE(),15,GETDATE(),GETDATE())," +
                        "('Design Tips',28,GETDATE(),16,GETDATE(),GETDATE())," +
                        "('Mindset Talk',33,GETDATE(),17,GETDATE(),GETDATE())," +
                        "('Arabic Culture',38,GETDATE(),18,GETDATE(),GETDATE())," +
                        "('World Updates',42,GETDATE(),19,GETDATE(),GETDATE())," +
                        "('Daily Episode',27,GETDATE(),20,GETDATE(),GETDATE());";

                    cmd.ExecuteNonQuery();
                    Console.WriteLine("Episodes inserted.");
                }
            }
            catch (Exception ex)
            {
                Console.WriteLine("Error inserting data: " + ex.Message);
            }
        }
    }
}

