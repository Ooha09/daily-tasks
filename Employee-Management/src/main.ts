// Class decorator: runs when the class is defined.

export const LogClass: ClassDecorator = (constructor) => {

    console.log("[LogClass] Class decorated successfully.");

    console.log(`[LogClass] Class name: ${constructor.name}`);

};

export default LogClass;