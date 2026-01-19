export default function flatCss(styles, classes) {
    let classNames = classes.split(" ");
    let moduleClassNames = [];

    classNames.forEach((className) => {
        moduleClassNames.push(styles[className]);
    });
    return moduleClassNames.join(" ");
};
