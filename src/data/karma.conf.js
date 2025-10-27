module.exports = function (config) {
  config.set({
    basePath: "",
    frameworks: ["jasmine", "webpack"],
    files: [
      { pattern: "src/**/*.spec.js", watched: false }
    ],
    preprocessors: {
      "src/**/*.spec.js": ["webpack"]
    },
    webpack: {
      mode: 'development',
      module: {
        rules: [
          {
            test: /\.js$|\.jsx$/,
            exclude: /node_modules/,
            use: {
              loader: "babel-loader",
              options: {
                presets: ["@babel/preset-env"]
              }
            }
          }
        ]
      },
      resolve: {
        extensions: ['.js', '.jsx']
      }
    },
    reporters: ["progress", "kjhtml"],
    browsers: ["ChromeHeadless"],
    singleRun: true
  });
};
