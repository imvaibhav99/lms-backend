import "dotenv/config";
import mongoose from "mongoose";
import { User } from "../models/user.model.js";
import { Course } from "../models/course.model.js";
import { Lecture } from "../models/lecture.model.js";

const MONGO_URI = process.env.MONGO_URI;

const seedData = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("✅ Connected to MongoDB");

    // Clear existing seed data (optional — comment out if you want to keep existing data)
    await Lecture.deleteMany({});
    await Course.deleteMany({});
    console.log("🗑️  Cleared existing courses and lectures");

    // Create or find an instructor
    let instructor = await User.findOne({ role: "instructor" });
    if (!instructor) {
      instructor = await User.create({
        name: "Alex Thompson",
        email: "instructor@lms.com",
        password: "Instructor@123",
        role: "instructor",
      });
      console.log("👨‍🏫 Created instructor:", instructor.email);
    } else {
      console.log("👨‍🏫 Using existing instructor:", instructor.email);
    }

    // ─── Course Data ────────────────────────────────────────────────────

    const courses = [
      // ══════════════════════════════════════════════════════════════════
      // WEB DEVELOPMENT
      // ══════════════════════════════════════════════════════════════════
      {
        title: "The Complete React & Next.js Developer Course",
        subtitle: "Build production-ready apps with React 19, Next.js 15, TypeScript, and modern tooling",
        description: "Master modern front-end development from the ground up. This comprehensive course takes you from React fundamentals to building full-stack applications with Next.js. You'll learn component architecture, hooks, state management with Zustand, server components, API routes, authentication with NextAuth, database integration with Prisma, and deployment to Vercel. Includes 5 real-world projects: a portfolio site, e-commerce store, social media dashboard, real-time chat app, and a SaaS landing page.",
        category: "Web Development",
        level: "intermediate",
        price: 2499,
        thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800",
        isPublished: true,
        totalDuration: 4200,
        lectures: [
          { title: "Course Introduction & Setup", description: "Welcome to the course! Setting up VS Code, Node.js, and creating your first React app.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "react-next-1", duration: 12.5, isPreview: true, order: 1 },
          { title: "React Fundamentals — JSX & Components", description: "Understanding JSX syntax, functional components, and component composition patterns.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "react-next-2", duration: 28.0, order: 2 },
          { title: "Hooks Deep Dive — useState, useEffect, useRef", description: "Master React hooks for state management, side effects, and DOM references.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "react-next-3", duration: 35.0, order: 3 },
          { title: "Advanced Hooks — useMemo, useCallback, Custom Hooks", description: "Performance optimization and creating reusable custom hooks.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "react-next-4", duration: 30.0, order: 4 },
          { title: "State Management with Zustand", description: "Simple and scalable global state management using Zustand.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "react-next-5", duration: 22.0, order: 5 },
          { title: "Next.js 15 — App Router & Server Components", description: "Understanding the Next.js app directory, layouts, loading states, and server components.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "react-next-6", duration: 40.0, order: 6 },
          { title: "Authentication with NextAuth.js", description: "Implementing Google, GitHub, and credential-based auth with NextAuth.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "react-next-7", duration: 25.0, order: 7 },
          { title: "Project: Full-Stack E-Commerce Store", description: "Build a complete e-commerce app with cart, checkout, and Stripe payments.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "react-next-8", duration: 55.0, order: 8 },
        ],
      },
      {
        title: "Node.js, Express & MongoDB — The Complete Backend",
        subtitle: "Build RESTful APIs, real-time apps, and scalable microservices with Node.js",
        description: "Learn backend development with Node.js and Express from scratch. This course covers REST API design, MongoDB with Mongoose, authentication with JWT, file uploads with Multer and Cloudinary, real-time communication with Socket.io, error handling, testing with Jest, containerization with Docker, and CI/CD pipelines. Build 4 projects: a blog API, real-time chat server, job board platform, and a video streaming service.",
        category: "Web Development",
        level: "intermediate",
        price: 1999,
        thumbnail: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800",
        isPublished: true,
        totalDuration: 3600,
        lectures: [
          { title: "Node.js Fundamentals & Event Loop", description: "Understanding Node.js architecture, the event loop, and asynchronous patterns.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "node-1", duration: 20.0, isPreview: true, order: 1 },
          { title: "Express.js — Routing & Middleware", description: "Setting up Express, creating routes, and understanding the middleware pipeline.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "node-2", duration: 25.0, order: 2 },
          { title: "MongoDB & Mongoose — Data Modeling", description: "Schema design, relationships, virtuals, and population in Mongoose.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "node-3", duration: 30.0, order: 3 },
          { title: "Authentication & Authorization with JWT", description: "Implementing secure auth with bcrypt, JWT, cookies, and role-based access.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "node-4", duration: 35.0, order: 4 },
          { title: "File Uploads with Multer & Cloudinary", description: "Handling file uploads, image processing, and cloud storage integration.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "node-5", duration: 20.0, order: 5 },
          { title: "Real-Time with Socket.io", description: "Building real-time features like chat, notifications, and live updates.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "node-6", duration: 28.0, order: 6 },
          { title: "Testing with Jest & Supertest", description: "Unit testing, integration testing, and test-driven development.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "node-7", duration: 22.0, order: 7 },
        ],
      },
      {
        title: "HTML, CSS & JavaScript — Complete Web Dev Bootcamp",
        subtitle: "Start from zero and become a confident frontend developer",
        description: "The perfect starting point for absolute beginners. Learn HTML5 semantics, CSS3 layouts (Flexbox, Grid), responsive design, CSS animations, JavaScript ES6+ fundamentals, DOM manipulation, Fetch API, and local storage. By the end, you'll build 10+ projects including a weather app, quiz game, expense tracker, and a responsive portfolio website.",
        category: "Web Development",
        level: "beginner",
        price: 999,
        thumbnail: "https://images.unsplash.com/photo-1621839673705-6617adf9e890?w=800",
        isPublished: true,
        totalDuration: 3000,
        lectures: [
          { title: "How the Web Works — A Visual Guide", description: "Understanding browsers, HTTP, DNS, and how websites are delivered to your screen.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "html-1", duration: 15.0, isPreview: true, order: 1 },
          { title: "HTML5 — Structure & Semantic Elements", description: "Building well-structured web pages with semantic HTML tags.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "html-2", duration: 25.0, order: 2 },
          { title: "CSS3 — Flexbox & Grid Mastery", description: "Creating responsive layouts with modern CSS layout techniques.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "html-3", duration: 35.0, order: 3 },
          { title: "JavaScript — Variables, Functions & Loops", description: "JavaScript fundamentals with practical examples and exercises.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "html-4", duration: 30.0, order: 4 },
          { title: "DOM Manipulation & Events", description: "Making web pages interactive by manipulating the Document Object Model.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "html-5", duration: 28.0, order: 5 },
          { title: "Project: Responsive Portfolio Website", description: "Build and deploy a stunning portfolio site with animations.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "html-6", duration: 40.0, order: 6 },
        ],
      },

      // ══════════════════════════════════════════════════════════════════
      // DATA SCIENCE
      // ══════════════════════════════════════════════════════════════════
      {
        title: "Python for Data Science & Machine Learning",
        subtitle: "Master NumPy, Pandas, Matplotlib, Scikit-Learn, and TensorFlow",
        description: "A comprehensive data science course using Python. Start with Python programming fundamentals, then dive into data manipulation with NumPy and Pandas, data visualization with Matplotlib and Seaborn, statistical analysis, machine learning with Scikit-Learn, deep learning with TensorFlow/Keras, and natural language processing. Includes 6 capstone projects with real-world datasets from Kaggle.",
        category: "Data Science",
        level: "intermediate",
        price: 2999,
        thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800",
        isPublished: true,
        totalDuration: 4800,
        lectures: [
          { title: "Python Crash Course for Data Science", description: "Essential Python syntax, data types, and functions for data work.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "ds-1", duration: 30.0, isPreview: true, order: 1 },
          { title: "NumPy — Numerical Computing", description: "Arrays, broadcasting, linear algebra, and random number generation.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "ds-2", duration: 25.0, order: 2 },
          { title: "Pandas — Data Manipulation", description: "DataFrames, filtering, grouping, merging, and time series analysis.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "ds-3", duration: 35.0, order: 3 },
          { title: "Data Visualization with Matplotlib & Seaborn", description: "Creating publication-quality charts, plots, and dashboards.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "ds-4", duration: 28.0, order: 4 },
          { title: "Machine Learning — Regression & Classification", description: "Linear regression, logistic regression, decision trees, and random forests.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "ds-5", duration: 40.0, order: 5 },
          { title: "Deep Learning with TensorFlow", description: "Neural networks, CNNs, RNNs, and transfer learning.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "ds-6", duration: 45.0, order: 6 },
          { title: "Capstone: Predicting Housing Prices", description: "End-to-end ML project with data cleaning, feature engineering, and model deployment.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "ds-7", duration: 50.0, order: 7 },
        ],
      },
      {
        title: "SQL & Database Design Masterclass",
        subtitle: "From basic queries to advanced performance tuning and database architecture",
        description: "Learn SQL from scratch and master database design. Covers SELECT queries, JOINs, subqueries, window functions, CTEs, stored procedures, indexing strategies, query optimization, normalization, and ER diagram design. Practice with PostgreSQL and MySQL. Includes exercises with real business datasets and a final project designing a complete database for an e-commerce platform.",
        category: "Data Science",
        level: "beginner",
        price: 1499,
        thumbnail: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800",
        isPublished: true,
        totalDuration: 2400,
        lectures: [
          { title: "Introduction to Databases & SQL", description: "Understanding relational databases and writing your first queries.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "sql-1", duration: 18.0, isPreview: true, order: 1 },
          { title: "SELECT, WHERE, ORDER BY & Filtering", description: "Retrieving and filtering data from database tables.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "sql-2", duration: 22.0, order: 2 },
          { title: "JOINs — Combining Tables", description: "Inner join, left join, right join, full outer join, and cross join.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "sql-3", duration: 30.0, order: 3 },
          { title: "Window Functions & CTEs", description: "Advanced SQL with RANK, ROW_NUMBER, LAG, LEAD, and common table expressions.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "sql-4", duration: 28.0, order: 4 },
          { title: "Database Design & Normalization", description: "ER diagrams, 1NF through 3NF, and practical schema design.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "sql-5", duration: 25.0, order: 5 },
          { title: "Performance Tuning & Indexing", description: "Query optimization, EXPLAIN plans, and indexing strategies.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "sql-6", duration: 20.0, order: 6 },
        ],
      },
      {
        title: "Power BI & Tableau — Data Visualization Pro",
        subtitle: "Create stunning dashboards and tell stories with data",
        description: "Become a data visualization expert with Power BI and Tableau. Learn to connect to data sources, transform data with Power Query, create calculated measures with DAX, design interactive dashboards, publish and share reports, and implement row-level security. Parallel coverage of Tableau for cross-platform expertise. Includes 8 dashboard projects using real business data.",
        category: "Data Science",
        level: "beginner",
        price: 1799,
        thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800",
        isPublished: true,
        totalDuration: 2800,
        lectures: [
          { title: "Introduction to Data Visualization", description: "Principles of effective data visualization and dashboard design.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "bi-1", duration: 15.0, isPreview: true, order: 1 },
          { title: "Power BI — Connecting & Transforming Data", description: "Data sources, Power Query transformations, and data modeling.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "bi-2", duration: 25.0, order: 2 },
          { title: "DAX Formulas & Calculated Columns", description: "Writing DAX measures for complex calculations and KPIs.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "bi-3", duration: 30.0, order: 3 },
          { title: "Tableau — Getting Started", description: "Tableau interface, connecting to data, and creating basic visualizations.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "bi-4", duration: 22.0, order: 4 },
          { title: "Project: Sales Performance Dashboard", description: "Build an interactive sales dashboard with drill-down capabilities.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "bi-5", duration: 35.0, order: 5 },
        ],
      },

      // ══════════════════════════════════════════════════════════════════
      // MOBILE DEVELOPMENT
      // ══════════════════════════════════════════════════════════════════
      {
        title: "React Native — Build Cross-Platform Mobile Apps",
        subtitle: "One codebase for iOS & Android with Expo and React Native CLI",
        description: "Build beautiful, performant mobile apps for iOS and Android with React Native. Covers Expo workflow, navigation with React Navigation, state management, native modules, animations with Reanimated, push notifications, camera and location access, app store deployment, and performance optimization. Build 3 complete apps: a fitness tracker, food delivery app, and a social media clone.",
        category: "Mobile Development",
        level: "intermediate",
        price: 2299,
        thumbnail: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800",
        isPublished: true,
        totalDuration: 3800,
        lectures: [
          { title: "React Native & Expo Setup", description: "Setting up the development environment for iOS and Android.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "rn-1", duration: 15.0, isPreview: true, order: 1 },
          { title: "Core Components & Styling", description: "View, Text, Image, ScrollView, FlatList, and StyleSheet API.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "rn-2", duration: 28.0, order: 2 },
          { title: "Navigation — Stacks, Tabs & Drawers", description: "Implementing complex navigation patterns with React Navigation.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "rn-3", duration: 32.0, order: 3 },
          { title: "Animations with Reanimated", description: "Smooth 60fps animations using React Native Reanimated library.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "rn-4", duration: 25.0, order: 4 },
          { title: "Native Device Features", description: "Camera, location, push notifications, and biometric authentication.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "rn-5", duration: 30.0, order: 5 },
          { title: "Project: Food Delivery App", description: "Build a complete food delivery app with maps, real-time tracking, and payments.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "rn-6", duration: 55.0, order: 6 },
        ],
      },
      {
        title: "Flutter & Dart — The Complete Guide",
        subtitle: "Build beautiful native apps for mobile, web, and desktop from a single codebase",
        description: "Learn Flutter from scratch and build stunning cross-platform apps. Covers Dart programming, widget tree architecture, state management with Riverpod, responsive design, platform-specific code, Firebase integration, animations, and publishing to app stores. Build 4 apps: a chat app, e-commerce app, task manager, and a streaming music player.",
        category: "Mobile Development",
        level: "beginner",
        price: 1999,
        thumbnail: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800",
        isPublished: true,
        totalDuration: 3200,
        lectures: [
          { title: "Dart Language Fundamentals", description: "Variables, functions, classes, async/await, and null safety.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "flutter-1", duration: 25.0, isPreview: true, order: 1 },
          { title: "Flutter Widgets — Stateless vs Stateful", description: "Understanding the widget tree and building custom widgets.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "flutter-2", duration: 30.0, order: 2 },
          { title: "Layouts — Row, Column, Stack & GridView", description: "Building complex responsive layouts with Flutter.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "flutter-3", duration: 28.0, order: 3 },
          { title: "State Management with Riverpod", description: "Scalable state management pattern for Flutter applications.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "flutter-4", duration: 35.0, order: 4 },
          { title: "Firebase Integration", description: "Auth, Firestore, Storage, and Cloud Functions with Flutter.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "flutter-5", duration: 30.0, order: 5 },
          { title: "Project: Real-Time Chat Application", description: "Build a complete WhatsApp-style chat app with Firebase backend.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "flutter-6", duration: 45.0, order: 6 },
        ],
      },
      {
        title: "SwiftUI — iOS App Development",
        subtitle: "Build native iOS apps with Apple's modern declarative UI framework",
        description: "Master iOS development with SwiftUI and Swift. Covers Swift fundamentals, declarative UI, navigation, data flow with @State/@Binding/@Observable, Core Data, CloudKit, widgets, App Clips, and App Store submission. Build 5 apps: a habit tracker, recipe book, weather app, podcast player, and a fitness companion with HealthKit integration.",
        category: "Mobile Development",
        level: "intermediate",
        price: 2499,
        thumbnail: "https://images.unsplash.com/photo-1621839673705-6617adf9e890?w=800",
        isPublished: true,
        totalDuration: 3500,
        lectures: [
          { title: "Swift Language Essentials", description: "Optionals, protocols, generics, closures, and concurrency.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "swift-1", duration: 30.0, isPreview: true, order: 1 },
          { title: "SwiftUI Views & Modifiers", description: "Building interfaces with Text, Image, Button, and custom modifiers.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "swift-2", duration: 25.0, order: 2 },
          { title: "Navigation & Data Flow", description: "NavigationStack, @State, @Binding, @Observable, and environment values.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "swift-3", duration: 32.0, order: 3 },
          { title: "Persistence — Core Data & SwiftData", description: "Local data storage with Core Data and the new SwiftData framework.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "swift-4", duration: 28.0, order: 4 },
          { title: "Project: Fitness Companion App", description: "Build a fitness tracking app with HealthKit, charts, and widgets.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "swift-5", duration: 50.0, order: 5 },
        ],
      },

      // ══════════════════════════════════════════════════════════════════
      // CLOUD COMPUTING
      // ══════════════════════════════════════════════════════════════════
      {
        title: "AWS Certified Solutions Architect — Complete Guide",
        subtitle: "Pass the SAA-C03 exam and architect scalable cloud solutions",
        description: "Comprehensive preparation for the AWS Solutions Architect Associate certification. Covers EC2, S3, VPC, IAM, RDS, DynamoDB, Lambda, CloudFront, Route 53, ECS/EKS, CloudFormation, and cost optimization strategies. Includes hands-on labs, architecture diagrams, and 3 practice exams with 195 questions. 95% of students pass on their first attempt.",
        category: "Cloud Computing",
        level: "intermediate",
        price: 2799,
        thumbnail: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800",
        isPublished: true,
        totalDuration: 4000,
        lectures: [
          { title: "AWS Global Infrastructure", description: "Regions, AZs, edge locations, and the AWS shared responsibility model.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "aws-1", duration: 18.0, isPreview: true, order: 1 },
          { title: "IAM — Identity & Access Management", description: "Users, groups, roles, policies, and MFA configuration.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "aws-2", duration: 25.0, order: 2 },
          { title: "EC2 — Elastic Compute Cloud", description: "Instance types, AMIs, security groups, EBS, and auto-scaling.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "aws-3", duration: 35.0, order: 3 },
          { title: "S3 — Simple Storage Service", description: "Buckets, versioning, lifecycle policies, and cross-region replication.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "aws-4", duration: 28.0, order: 4 },
          { title: "VPC — Networking Deep Dive", description: "Subnets, route tables, NAT gateways, VPC peering, and VPN.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "aws-5", duration: 40.0, order: 5 },
          { title: "Serverless — Lambda & API Gateway", description: "Building serverless applications with Lambda, API Gateway, and DynamoDB.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "aws-6", duration: 32.0, order: 6 },
          { title: "Practice Exam 1 — Full Walkthrough", description: "65-question practice exam with detailed explanations.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "aws-7", duration: 45.0, order: 7 },
        ],
      },
      {
        title: "Docker & Kubernetes — DevOps Essentials",
        subtitle: "Containerize, orchestrate, and deploy applications at scale",
        description: "Master containerization with Docker and orchestration with Kubernetes. Covers Dockerfiles, multi-stage builds, Docker Compose, K8s architecture, Pods, Deployments, Services, Ingress, Helm charts, CI/CD with GitHub Actions, monitoring with Prometheus & Grafana, and service mesh with Istio. Includes hands-on labs deploying a microservices application.",
        category: "Cloud Computing",
        level: "advanced",
        price: 2499,
        thumbnail: "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=800",
        isPublished: true,
        totalDuration: 3400,
        lectures: [
          { title: "Containers vs VMs — Why Docker?", description: "Understanding containerization and why it revolutionized deployment.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "docker-1", duration: 15.0, isPreview: true, order: 1 },
          { title: "Dockerfiles & Multi-Stage Builds", description: "Writing efficient Dockerfiles and optimizing image sizes.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "docker-2", duration: 25.0, order: 2 },
          { title: "Docker Compose for Multi-Container Apps", description: "Defining and running multi-container applications.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "docker-3", duration: 22.0, order: 3 },
          { title: "Kubernetes Architecture", description: "Master and worker nodes, API server, etcd, scheduler, and kubelet.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "docker-4", duration: 30.0, order: 4 },
          { title: "Deployments, Services & Ingress", description: "Managing application lifecycle and exposing services.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "docker-5", duration: 35.0, order: 5 },
          { title: "Helm Charts & CI/CD", description: "Packaging K8s apps with Helm and automating with GitHub Actions.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "docker-6", duration: 28.0, order: 6 },
        ],
      },
      {
        title: "Terraform — Infrastructure as Code",
        subtitle: "Automate cloud infrastructure provisioning across any provider",
        description: "Learn Infrastructure as Code with Terraform. Covers HCL syntax, providers (AWS, Azure, GCP), resource management, state files, modules, workspaces, remote backends, Terraform Cloud, testing, and best practices. Build reusable infrastructure modules and automate the provisioning of complete multi-tier architectures.",
        category: "Cloud Computing",
        level: "advanced",
        price: 1999,
        thumbnail: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800",
        isPublished: true,
        totalDuration: 2200,
        lectures: [
          { title: "Infrastructure as Code — Concepts", description: "Why IaC matters and how Terraform compares to alternatives.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "tf-1", duration: 12.0, isPreview: true, order: 1 },
          { title: "HCL Syntax & First Resources", description: "Variables, outputs, data sources, and provisioning your first infrastructure.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "tf-2", duration: 25.0, order: 2 },
          { title: "State Management & Remote Backends", description: "Understanding state, locking, and configuring S3 + DynamoDB backend.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "tf-3", duration: 22.0, order: 3 },
          { title: "Modules — Reusable Infrastructure", description: "Creating, publishing, and consuming Terraform modules.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "tf-4", duration: 28.0, order: 4 },
          { title: "Project: Multi-Tier Architecture on AWS", description: "Provision a VPC, load balancer, auto-scaling group, RDS, and S3 with Terraform.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "tf-5", duration: 40.0, order: 5 },
        ],
      },

      // ══════════════════════════════════════════════════════════════════
      // UI/UX DESIGN
      // ══════════════════════════════════════════════════════════════════
      {
        title: "Figma Masterclass — UI/UX Design from Scratch",
        subtitle: "Design beautiful interfaces and prototypes like a professional",
        description: "Learn professional UI/UX design with Figma. Covers design fundamentals, typography, color theory, layout principles, auto-layout, components and variants, design systems, interactive prototyping, handoff to developers, and Figma plugins. Design 6 complete projects: a mobile banking app, SaaS dashboard, e-commerce website, travel app, a design system, and a presentation deck.",
        category: "UI/UX Design",
        level: "beginner",
        price: 1699,
        thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800",
        isPublished: true,
        totalDuration: 2800,
        lectures: [
          { title: "Design Thinking & UX Fundamentals", description: "Understanding user-centered design, personas, and user journeys.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "figma-1", duration: 20.0, isPreview: true, order: 1 },
          { title: "Figma Interface & Core Tools", description: "Frames, shapes, pen tool, text, images, and keyboard shortcuts.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "figma-2", duration: 25.0, order: 2 },
          { title: "Typography & Color Theory", description: "Choosing fonts, creating type hierarchies, and building color palettes.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "figma-3", duration: 22.0, order: 3 },
          { title: "Auto Layout & Components", description: "Building responsive, reusable design components with auto layout.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "figma-4", duration: 30.0, order: 4 },
          { title: "Interactive Prototyping", description: "Creating clickable prototypes with transitions and micro-interactions.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "figma-5", duration: 25.0, order: 5 },
          { title: "Project: Mobile Banking App Design", description: "Design a complete mobile banking app from wireframes to high-fidelity mockups.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "figma-6", duration: 40.0, order: 6 },
        ],
      },
      {
        title: "UX Research & Usability Testing",
        subtitle: "Make data-driven design decisions with real user insights",
        description: "Master UX research methods to create user-centered products. Covers research planning, user interviews, surveys, card sorting, tree testing, heuristic evaluation, A/B testing, usability testing, analytics interpretation, and research documentation. Practice with real research studies and learn to present findings to stakeholders.",
        category: "UI/UX Design",
        level: "intermediate",
        price: 1899,
        thumbnail: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=800",
        isPublished: true,
        totalDuration: 2200,
        lectures: [
          { title: "Introduction to UX Research", description: "Why research matters and the different types of UX research.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "uxr-1", duration: 15.0, isPreview: true, order: 1 },
          { title: "User Interviews — Planning & Conducting", description: "Writing interview scripts, recruiting participants, and note-taking.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "uxr-2", duration: 25.0, order: 2 },
          { title: "Surveys & Quantitative Methods", description: "Designing effective surveys and analyzing quantitative data.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "uxr-3", duration: 22.0, order: 3 },
          { title: "Usability Testing in Practice", description: "Moderated and unmoderated testing, task design, and analysis.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "uxr-4", duration: 30.0, order: 4 },
          { title: "Presenting Research Findings", description: "Creating compelling research reports and presenting to stakeholders.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "uxr-5", duration: 20.0, order: 5 },
        ],
      },
      {
        title: "Motion Design for UI — After Effects & Lottie",
        subtitle: "Create stunning micro-animations and interactive UI motion",
        description: "Learn to create professional UI animations with After Effects and export them for web/mobile with Lottie. Covers animation principles, easing curves, loading animations, page transitions, micro-interactions, icon animations, onboarding flows, and performance optimization. Export to Lottie JSON for use in React, React Native, Flutter, and vanilla JS.",
        category: "UI/UX Design",
        level: "advanced",
        price: 2199,
        thumbnail: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800",
        isPublished: true,
        totalDuration: 2600,
        lectures: [
          { title: "Animation Principles for UI", description: "The 12 principles of animation applied to user interface design.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "motion-1", duration: 18.0, isPreview: true, order: 1 },
          { title: "After Effects Fundamentals", description: "Keyframes, easing, graph editor, and shape layer animations.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "motion-2", duration: 30.0, order: 2 },
          { title: "Micro-Interactions — Buttons & Icons", description: "Creating delightful micro-animations for common UI elements.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "motion-3", duration: 25.0, order: 3 },
          { title: "Page Transitions & Loading States", description: "Smooth page transitions and engaging loading animations.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "motion-4", duration: 28.0, order: 4 },
          { title: "Exporting to Lottie for Web & Mobile", description: "Using Bodymovin to export animations as Lottie JSON files.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "motion-5", duration: 22.0, order: 5 },
        ],
      },

      // ══════════════════════════════════════════════════════════════════
      // CYBERSECURITY
      // ══════════════════════════════════════════════════════════════════
      {
        title: "Ethical Hacking & Penetration Testing",
        subtitle: "Learn offensive security and protect systems from real-world threats",
        description: "Become an ethical hacker from scratch. Covers networking fundamentals, Linux for hackers, reconnaissance, scanning with Nmap, vulnerability assessment, exploitation with Metasploit, web app hacking (OWASP Top 10), wireless network attacks, social engineering, post-exploitation, and report writing. Practice in legal lab environments with HackTheBox and TryHackMe.",
        category: "Cybersecurity",
        level: "intermediate",
        price: 2999,
        thumbnail: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800",
        isPublished: true,
        totalDuration: 4200,
        lectures: [
          { title: "Introduction to Ethical Hacking", description: "Legal considerations, methodology, and setting up your hacking lab.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "hack-1", duration: 20.0, isPreview: true, order: 1 },
          { title: "Networking Fundamentals for Hackers", description: "TCP/IP, DNS, HTTP, and network protocols from a security perspective.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "hack-2", duration: 30.0, order: 2 },
          { title: "Reconnaissance & Information Gathering", description: "OSINT, Google dorking, Shodan, and passive/active reconnaissance.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "hack-3", duration: 25.0, order: 3 },
          { title: "Scanning & Enumeration with Nmap", description: "Port scanning, service detection, and OS fingerprinting.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "hack-4", duration: 28.0, order: 4 },
          { title: "Web Application Hacking — OWASP Top 10", description: "SQL injection, XSS, CSRF, and other common web vulnerabilities.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "hack-5", duration: 40.0, order: 5 },
          { title: "Exploitation with Metasploit", description: "Using the Metasploit framework for vulnerability exploitation.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "hack-6", duration: 35.0, order: 6 },
          { title: "Lab: HackTheBox Challenge Walkthrough", description: "Step-by-step walkthrough of a real HackTheBox machine.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "hack-7", duration: 45.0, order: 7 },
        ],
      },
      {
        title: "CompTIA Security+ Certification Prep",
        subtitle: "Complete preparation for the SY0-701 exam with practice tests",
        description: "Everything you need to pass the CompTIA Security+ SY0-701 exam. Covers threats/vulnerabilities, architecture/design, implementation, operations/incident response, and governance/risk/compliance. Includes detailed notes, flashcards, and 4 full-length practice exams (340+ questions). Perfect for getting your first cybersecurity certification.",
        category: "Cybersecurity",
        level: "beginner",
        price: 1799,
        thumbnail: "https://images.unsplash.com/photo-1563986768609-322da13575f2?w=800",
        isPublished: true,
        totalDuration: 3000,
        lectures: [
          { title: "Security+ Overview & Study Plan", description: "Exam objectives, study strategies, and what to expect.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "sec-1", duration: 12.0, isPreview: true, order: 1 },
          { title: "Threats, Attacks & Vulnerabilities", description: "Malware types, social engineering, application attacks, and IoT threats.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "sec-2", duration: 35.0, order: 2 },
          { title: "Architecture & Design", description: "Security frameworks, cloud security, virtualization, and zero trust.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "sec-3", duration: 30.0, order: 3 },
          { title: "Implementation — Security Controls", description: "Cryptography, PKI, authentication methods, and endpoint security.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "sec-4", duration: 32.0, order: 4 },
          { title: "Operations & Incident Response", description: "Security tools, incident management, digital forensics, and disaster recovery.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "sec-5", duration: 28.0, order: 5 },
          { title: "Practice Exam — Full Walkthrough", description: "90-question practice exam with detailed explanations for every answer.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "sec-6", duration: 40.0, order: 6 },
        ],
      },
      {
        title: "Web Application Security & Bug Bounty Hunting",
        subtitle: "Find vulnerabilities in real applications and earn bounties",
        description: "Learn to find security vulnerabilities in web applications and participate in bug bounty programs. Covers Burp Suite, SQL injection, XSS, SSRF, IDOR, authentication flaws, API security testing, file upload vulnerabilities, business logic errors, and writing professional vulnerability reports. Practice on real-world bug bounty platforms.",
        category: "Cybersecurity",
        level: "advanced",
        price: 2599,
        thumbnail: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800",
        isPublished: true,
        totalDuration: 3200,
        lectures: [
          { title: "Bug Bounty Ecosystem Overview", description: "Platforms, scope, rules of engagement, and getting started.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "bb-1", duration: 15.0, isPreview: true, order: 1 },
          { title: "Burp Suite — Your Primary Weapon", description: "Setting up and mastering Burp Suite for web app testing.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "bb-2", duration: 28.0, order: 2 },
          { title: "SQL Injection — From Basic to Blind", description: "Finding and exploiting SQL injection vulnerabilities.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "bb-3", duration: 35.0, order: 3 },
          { title: "XSS, CSRF & SSRF Attacks", description: "Client-side and server-side request forgery attacks.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "bb-4", duration: 30.0, order: 4 },
          { title: "API Security Testing", description: "BOLA, broken authentication, and mass assignment in REST APIs.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "bb-5", duration: 25.0, order: 5 },
          { title: "Writing Professional Reports", description: "Crafting clear, actionable vulnerability reports that get paid.", videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", publicId: "bb-6", duration: 18.0, order: 6 },
        ],
      },
    ];

    // ─── Create Courses & Lectures ──────────────────────────────────────

    let totalCourses = 0;
    let totalLectures = 0;

    for (const courseData of courses) {
      const { lectures: lecturesData, ...courseFields } = courseData;

      // Create lectures first
      const createdLectures = await Lecture.insertMany(lecturesData);
      totalLectures += createdLectures.length;

      // Create course with lecture references
      const course = await Course.create({
        ...courseFields,
        instructor: instructor._id,
        lectures: createdLectures.map((l) => l._id),
        totalLectures: createdLectures.length,
      });

      totalCourses++;
      console.log(`📚 Created: ${course.title} (${createdLectures.length} lectures)`);
    }

    // Update instructor's createdCourses
    const allCourses = await Course.find({ instructor: instructor._id });
    instructor.createdCourses = allCourses.map((c) => c._id);
    await instructor.save({ validateBeforeSave: false });

    console.log("\n════════════════════════════════════════════════");
    console.log(`✅ Seeding complete!`);
    console.log(`   📚 ${totalCourses} courses created`);
    console.log(`   🎥 ${totalLectures} lectures created`);
    console.log(`   👨‍🏫 Instructor: ${instructor.email}`);
    console.log("════════════════════════════════════════════════\n");

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding failed:", error);
    await mongoose.disconnect();
    process.exit(1);
  }
};

seedData();
