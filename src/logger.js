// // import pino from "pino";

// // const logger = pino({
// //   browser: {
// //     serialize: true,
// //     asObject: true,
// //     transmit: {
// //       send: (level, logEvent) => {
// //         console.log("LOG:", level, logEvent);
// //       }
// //     }
// //   }
// // });

// // export default logger;

// import pino from "pino";
// const logger = pino({
//   browser: {
//     serialize: true,
//     asObject: true,
//     transmit: {
//       send,
//     },
//   },
// });
// export default logger;
import pino from "pino/browser";

// define send function because assignment used it
function send(level, logEvent) {
  console.log("PINO LOG →", level, logEvent);
}

const logger = pino({
  browser: {
    serialize: true,
    asObject: true,
    transmit: {
      send,  // matches assignment, but now works!
    },
  },
});

export default logger;