let path = require('path');
let glob = require("glob");
const HtmlWebpackPlugin = require('html-webpack-plugin');
let MiniCssExtractPlugin = require('mini-css-extract-plugin');
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');
const TerserPlugin = require('terser-webpack-plugin');

let conf = {
    entry: ['./src/main.js', './src/assets/css/style.scss'],
    output: {
        filename: 'main.js',
        path: path.resolve(__dirname, 'dist')
    },
    module: {
        rules: [
            {
                test: /\.js$/,
                exclude: /node_modules/,
                use: {
                    loader: 'babel-loader'
                }
            },
            {
                test: /\.((c|sa|sc)ss)$/i,
                use: [
                    {
                        loader: MiniCssExtractPlugin.loader,
                        options: {
                            publicPath: '../../',
                        }
                    },
                    {
                        loader: 'css-loader',
                        options: {
                            importLoaders: 1
                        }
                    },
                    {
                        loader: "postcss-loader",
                        options: {
                            postcssOptions: {
                                plugins: [
                                    [
                                        "postcss-preset-env"
                                    ]
                                ],
                            },
                        }
                    },
                    {
                        loader: "sass-loader",
                        options: {
                            sassOptions: {
                                // outputStyle: 'expanded',  
                                outputStyle: "compressed",
                            }
                        }
                    }
                ]
            },
            {
                test: /\.html$/i,
                loader: 'html-loader',
                options: {
                    minimize: false,
                },
            },
            {
                test: /\.(png|svg|jpg|jpeg|gif|webp)$/i,
                type: 'asset/resource',
                generator: {
                    filename: 'public/img/[name][ext]'
                }
            },
            {
                test: /\.(woff|woff2|eot|ttf|otf)$/i,
                type: 'asset',
                generator: {
                    filename: 'public/fonts/[name][ext]'
                }
            },


        ]
    },
    devServer: {
        overlay: {
            warnings: true,
            errors: true,
        }
    },
    plugins: [
        new MiniCssExtractPlugin({
            filename: 'public/css/main.css'
        }),
        ...glob.sync('./src/*.html').map((htmlFile) => {
            return new HtmlWebpackPlugin({
                filename: path.basename(htmlFile),
                template: `./src/${path.basename(htmlFile)}`,
                inject: 'body',
                minify: false,
            });
        })
    ],
    stats: {
        children: true
    },
    optimization: {
        minimize: true,
        minimizer: [
            new CssMinimizerPlugin({
                minimizerOptions: {
                    preset: [
                        'default',
                        {
                            discardComments: { removeAll: true },
                        },
                    ],
                }
            }),
            new TerserPlugin()
        ],

    }
};
module.exports = (env, argv) => {
    let isProd = argv.mode === 'production';

    conf.devtool = isProd ? false : 'eval-cheap-module-source-map';

    conf.target = isProd ? 'browserslist' : 'web';

    return conf;
}