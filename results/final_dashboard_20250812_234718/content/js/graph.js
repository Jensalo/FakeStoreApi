/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 332.0, "minX": 0.0, "maxY": 1649.0, "series": [{"data": [[0.0, 332.0], [0.1, 332.0], [0.2, 332.0], [0.3, 332.0], [0.4, 334.0], [0.5, 334.0], [0.6, 334.0], [0.7, 334.0], [0.8, 334.0], [0.9, 334.0], [1.0, 337.0], [1.1, 337.0], [1.2, 337.0], [1.3, 337.0], [1.4, 338.0], [1.5, 338.0], [1.6, 338.0], [1.7, 338.0], [1.8, 338.0], [1.9, 338.0], [2.0, 339.0], [2.1, 339.0], [2.2, 339.0], [2.3, 339.0], [2.4, 340.0], [2.5, 340.0], [2.6, 340.0], [2.7, 341.0], [2.8, 341.0], [2.9, 341.0], [3.0, 341.0], [3.1, 341.0], [3.2, 341.0], [3.3, 341.0], [3.4, 342.0], [3.5, 342.0], [3.6, 342.0], [3.7, 342.0], [3.8, 342.0], [3.9, 342.0], [4.0, 343.0], [4.1, 343.0], [4.2, 343.0], [4.3, 343.0], [4.4, 344.0], [4.5, 344.0], [4.6, 344.0], [4.7, 344.0], [4.8, 344.0], [4.9, 344.0], [5.0, 344.0], [5.1, 344.0], [5.2, 344.0], [5.3, 344.0], [5.4, 345.0], [5.5, 345.0], [5.6, 345.0], [5.7, 345.0], [5.8, 345.0], [5.9, 345.0], [6.0, 346.0], [6.1, 346.0], [6.2, 346.0], [6.3, 346.0], [6.4, 346.0], [6.5, 346.0], [6.6, 346.0], [6.7, 346.0], [6.8, 346.0], [6.9, 346.0], [7.0, 347.0], [7.1, 347.0], [7.2, 347.0], [7.3, 347.0], [7.4, 347.0], [7.5, 347.0], [7.6, 347.0], [7.7, 347.0], [7.8, 347.0], [7.9, 347.0], [8.0, 347.0], [8.1, 347.0], [8.2, 347.0], [8.3, 347.0], [8.4, 347.0], [8.5, 347.0], [8.6, 347.0], [8.7, 347.0], [8.8, 347.0], [8.9, 347.0], [9.0, 347.0], [9.1, 347.0], [9.2, 347.0], [9.3, 347.0], [9.4, 348.0], [9.5, 348.0], [9.6, 348.0], [9.7, 348.0], [9.8, 348.0], [9.9, 348.0], [10.0, 348.0], [10.1, 348.0], [10.2, 348.0], [10.3, 348.0], [10.4, 348.0], [10.5, 348.0], [10.6, 348.0], [10.7, 349.0], [10.8, 349.0], [10.9, 349.0], [11.0, 349.0], [11.1, 349.0], [11.2, 349.0], [11.3, 349.0], [11.4, 349.0], [11.5, 349.0], [11.6, 349.0], [11.7, 349.0], [11.8, 349.0], [11.9, 349.0], [12.0, 349.0], [12.1, 350.0], [12.2, 350.0], [12.3, 350.0], [12.4, 350.0], [12.5, 350.0], [12.6, 350.0], [12.7, 350.0], [12.8, 350.0], [12.9, 350.0], [13.0, 350.0], [13.1, 351.0], [13.2, 351.0], [13.3, 351.0], [13.4, 351.0], [13.5, 351.0], [13.6, 351.0], [13.7, 351.0], [13.8, 351.0], [13.9, 351.0], [14.0, 351.0], [14.1, 351.0], [14.2, 351.0], [14.3, 351.0], [14.4, 351.0], [14.5, 351.0], [14.6, 351.0], [14.7, 351.0], [14.8, 351.0], [14.9, 351.0], [15.0, 351.0], [15.1, 352.0], [15.2, 352.0], [15.3, 352.0], [15.4, 352.0], [15.5, 352.0], [15.6, 352.0], [15.7, 352.0], [15.8, 352.0], [15.9, 352.0], [16.0, 352.0], [16.1, 352.0], [16.2, 352.0], [16.3, 352.0], [16.4, 352.0], [16.5, 352.0], [16.6, 352.0], [16.7, 352.0], [16.8, 352.0], [16.9, 352.0], [17.0, 352.0], [17.1, 352.0], [17.2, 352.0], [17.3, 352.0], [17.4, 352.0], [17.5, 352.0], [17.6, 352.0], [17.7, 353.0], [17.8, 353.0], [17.9, 353.0], [18.0, 353.0], [18.1, 353.0], [18.2, 353.0], [18.3, 353.0], [18.4, 353.0], [18.5, 353.0], [18.6, 353.0], [18.7, 353.0], [18.8, 353.0], [18.9, 353.0], [19.0, 353.0], [19.1, 353.0], [19.2, 353.0], [19.3, 353.0], [19.4, 354.0], [19.5, 354.0], [19.6, 354.0], [19.7, 354.0], [19.8, 354.0], [19.9, 354.0], [20.0, 354.0], [20.1, 354.0], [20.2, 354.0], [20.3, 354.0], [20.4, 355.0], [20.5, 355.0], [20.6, 355.0], [20.7, 355.0], [20.8, 355.0], [20.9, 355.0], [21.0, 355.0], [21.1, 355.0], [21.2, 355.0], [21.3, 355.0], [21.4, 355.0], [21.5, 355.0], [21.6, 355.0], [21.7, 355.0], [21.8, 355.0], [21.9, 355.0], [22.0, 355.0], [22.1, 355.0], [22.2, 355.0], [22.3, 355.0], [22.4, 355.0], [22.5, 355.0], [22.6, 355.0], [22.7, 356.0], [22.8, 356.0], [22.9, 356.0], [23.0, 356.0], [23.1, 356.0], [23.2, 356.0], [23.3, 356.0], [23.4, 356.0], [23.5, 356.0], [23.6, 356.0], [23.7, 356.0], [23.8, 356.0], [23.9, 356.0], [24.0, 356.0], [24.1, 356.0], [24.2, 356.0], [24.3, 356.0], [24.4, 356.0], [24.5, 356.0], [24.6, 356.0], [24.7, 356.0], [24.8, 356.0], [24.9, 356.0], [25.0, 356.0], [25.1, 356.0], [25.2, 356.0], [25.3, 356.0], [25.4, 356.0], [25.5, 356.0], [25.6, 356.0], [25.7, 357.0], [25.8, 357.0], [25.9, 357.0], [26.0, 357.0], [26.1, 357.0], [26.2, 357.0], [26.3, 357.0], [26.4, 357.0], [26.5, 357.0], [26.6, 357.0], [26.7, 357.0], [26.8, 357.0], [26.9, 357.0], [27.0, 357.0], [27.1, 357.0], [27.2, 357.0], [27.3, 357.0], [27.4, 357.0], [27.5, 357.0], [27.6, 357.0], [27.7, 357.0], [27.8, 357.0], [27.9, 357.0], [28.0, 358.0], [28.1, 358.0], [28.2, 358.0], [28.3, 358.0], [28.4, 358.0], [28.5, 358.0], [28.6, 358.0], [28.7, 358.0], [28.8, 358.0], [28.9, 358.0], [29.0, 358.0], [29.1, 358.0], [29.2, 358.0], [29.3, 358.0], [29.4, 358.0], [29.5, 358.0], [29.6, 358.0], [29.7, 358.0], [29.8, 358.0], [29.9, 358.0], [30.0, 358.0], [30.1, 358.0], [30.2, 358.0], [30.3, 358.0], [30.4, 359.0], [30.5, 359.0], [30.6, 359.0], [30.7, 359.0], [30.8, 359.0], [30.9, 359.0], [31.0, 359.0], [31.1, 359.0], [31.2, 359.0], [31.3, 359.0], [31.4, 359.0], [31.5, 359.0], [31.6, 359.0], [31.7, 360.0], [31.8, 360.0], [31.9, 360.0], [32.0, 360.0], [32.1, 360.0], [32.2, 360.0], [32.3, 360.0], [32.4, 360.0], [32.5, 360.0], [32.6, 360.0], [32.7, 360.0], [32.8, 360.0], [32.9, 360.0], [33.0, 360.0], [33.1, 360.0], [33.2, 360.0], [33.3, 360.0], [33.4, 360.0], [33.5, 360.0], [33.6, 360.0], [33.7, 361.0], [33.8, 361.0], [33.9, 361.0], [34.0, 361.0], [34.1, 361.0], [34.2, 361.0], [34.3, 361.0], [34.4, 361.0], [34.5, 361.0], [34.6, 361.0], [34.7, 362.0], [34.8, 362.0], [34.9, 362.0], [35.0, 362.0], [35.1, 362.0], [35.2, 362.0], [35.3, 362.0], [35.4, 362.0], [35.5, 362.0], [35.6, 362.0], [35.7, 362.0], [35.8, 362.0], [35.9, 362.0], [36.0, 363.0], [36.1, 363.0], [36.2, 363.0], [36.3, 363.0], [36.4, 363.0], [36.5, 363.0], [36.6, 363.0], [36.7, 363.0], [36.8, 363.0], [36.9, 363.0], [37.0, 363.0], [37.1, 363.0], [37.2, 363.0], [37.3, 363.0], [37.4, 363.0], [37.5, 363.0], [37.6, 363.0], [37.7, 363.0], [37.8, 363.0], [37.9, 363.0], [38.0, 364.0], [38.1, 364.0], [38.2, 364.0], [38.3, 364.0], [38.4, 364.0], [38.5, 364.0], [38.6, 364.0], [38.7, 364.0], [38.8, 364.0], [38.9, 364.0], [39.0, 364.0], [39.1, 364.0], [39.2, 364.0], [39.3, 364.0], [39.4, 365.0], [39.5, 365.0], [39.6, 365.0], [39.7, 365.0], [39.8, 365.0], [39.9, 365.0], [40.0, 366.0], [40.1, 366.0], [40.2, 366.0], [40.3, 366.0], [40.4, 366.0], [40.5, 366.0], [40.6, 366.0], [40.7, 366.0], [40.8, 366.0], [40.9, 366.0], [41.0, 366.0], [41.1, 366.0], [41.2, 366.0], [41.3, 366.0], [41.4, 366.0], [41.5, 366.0], [41.6, 366.0], [41.7, 366.0], [41.8, 366.0], [41.9, 366.0], [42.0, 367.0], [42.1, 367.0], [42.2, 367.0], [42.3, 367.0], [42.4, 367.0], [42.5, 367.0], [42.6, 367.0], [42.7, 367.0], [42.8, 367.0], [42.9, 367.0], [43.0, 367.0], [43.1, 367.0], [43.2, 367.0], [43.3, 367.0], [43.4, 368.0], [43.5, 368.0], [43.6, 368.0], [43.7, 368.0], [43.8, 368.0], [43.9, 368.0], [44.0, 368.0], [44.1, 368.0], [44.2, 368.0], [44.3, 368.0], [44.4, 368.0], [44.5, 368.0], [44.6, 368.0], [44.7, 369.0], [44.8, 369.0], [44.9, 369.0], [45.0, 369.0], [45.1, 369.0], [45.2, 369.0], [45.3, 369.0], [45.4, 370.0], [45.5, 370.0], [45.6, 370.0], [45.7, 370.0], [45.8, 370.0], [45.9, 370.0], [46.0, 370.0], [46.1, 370.0], [46.2, 370.0], [46.3, 370.0], [46.4, 370.0], [46.5, 370.0], [46.6, 370.0], [46.7, 371.0], [46.8, 371.0], [46.9, 371.0], [47.0, 371.0], [47.1, 372.0], [47.2, 372.0], [47.3, 372.0], [47.4, 372.0], [47.5, 372.0], [47.6, 372.0], [47.7, 372.0], [47.8, 372.0], [47.9, 372.0], [48.0, 372.0], [48.1, 372.0], [48.2, 372.0], [48.3, 372.0], [48.4, 373.0], [48.5, 373.0], [48.6, 373.0], [48.7, 373.0], [48.8, 373.0], [48.9, 373.0], [49.0, 373.0], [49.1, 373.0], [49.2, 373.0], [49.3, 373.0], [49.4, 373.0], [49.5, 373.0], [49.6, 373.0], [49.7, 373.0], [49.8, 373.0], [49.9, 373.0], [50.0, 373.0], [50.1, 373.0], [50.2, 373.0], [50.3, 373.0], [50.4, 374.0], [50.5, 374.0], [50.6, 374.0], [50.7, 374.0], [50.8, 374.0], [50.9, 374.0], [51.0, 374.0], [51.1, 374.0], [51.2, 374.0], [51.3, 374.0], [51.4, 374.0], [51.5, 374.0], [51.6, 374.0], [51.7, 375.0], [51.8, 375.0], [51.9, 375.0], [52.0, 375.0], [52.1, 375.0], [52.2, 375.0], [52.3, 375.0], [52.4, 376.0], [52.5, 376.0], [52.6, 376.0], [52.7, 376.0], [52.8, 376.0], [52.9, 376.0], [53.0, 376.0], [53.1, 377.0], [53.2, 377.0], [53.3, 377.0], [53.4, 377.0], [53.5, 377.0], [53.6, 377.0], [53.7, 377.0], [53.8, 377.0], [53.9, 377.0], [54.0, 377.0], [54.1, 377.0], [54.2, 377.0], [54.3, 377.0], [54.4, 377.0], [54.5, 377.0], [54.6, 377.0], [54.7, 378.0], [54.8, 378.0], [54.9, 378.0], [55.0, 378.0], [55.1, 378.0], [55.2, 378.0], [55.3, 378.0], [55.4, 378.0], [55.5, 378.0], [55.6, 378.0], [55.7, 378.0], [55.8, 378.0], [55.9, 378.0], [56.0, 378.0], [56.1, 379.0], [56.2, 379.0], [56.3, 379.0], [56.4, 379.0], [56.5, 379.0], [56.6, 379.0], [56.7, 379.0], [56.8, 379.0], [56.9, 379.0], [57.0, 379.0], [57.1, 380.0], [57.2, 380.0], [57.3, 380.0], [57.4, 380.0], [57.5, 380.0], [57.6, 380.0], [57.7, 380.0], [57.8, 380.0], [57.9, 380.0], [58.0, 380.0], [58.1, 380.0], [58.2, 380.0], [58.3, 380.0], [58.4, 380.0], [58.5, 380.0], [58.6, 380.0], [58.7, 381.0], [58.8, 381.0], [58.9, 381.0], [59.0, 381.0], [59.1, 381.0], [59.2, 381.0], [59.3, 381.0], [59.4, 381.0], [59.5, 381.0], [59.6, 381.0], [59.7, 382.0], [59.8, 382.0], [59.9, 382.0], [60.0, 382.0], [60.1, 382.0], [60.2, 382.0], [60.3, 382.0], [60.4, 383.0], [60.5, 383.0], [60.6, 383.0], [60.7, 383.0], [60.8, 383.0], [60.9, 383.0], [61.0, 383.0], [61.1, 383.0], [61.2, 383.0], [61.3, 383.0], [61.4, 383.0], [61.5, 383.0], [61.6, 383.0], [61.7, 383.0], [61.8, 383.0], [61.9, 383.0], [62.0, 384.0], [62.1, 384.0], [62.2, 384.0], [62.3, 384.0], [62.4, 384.0], [62.5, 384.0], [62.6, 384.0], [62.7, 384.0], [62.8, 384.0], [62.9, 384.0], [63.0, 384.0], [63.1, 384.0], [63.2, 384.0], [63.3, 384.0], [63.4, 384.0], [63.5, 384.0], [63.6, 384.0], [63.7, 385.0], [63.8, 385.0], [63.9, 385.0], [64.0, 386.0], [64.1, 386.0], [64.2, 386.0], [64.3, 386.0], [64.4, 388.0], [64.5, 388.0], [64.6, 388.0], [64.7, 388.0], [64.8, 388.0], [64.9, 388.0], [65.0, 389.0], [65.1, 389.0], [65.2, 389.0], [65.3, 389.0], [65.4, 390.0], [65.5, 390.0], [65.6, 390.0], [65.7, 390.0], [65.8, 390.0], [65.9, 390.0], [66.0, 390.0], [66.1, 390.0], [66.2, 390.0], [66.3, 390.0], [66.4, 391.0], [66.5, 391.0], [66.6, 391.0], [66.7, 391.0], [66.8, 391.0], [66.9, 391.0], [67.0, 392.0], [67.1, 392.0], [67.2, 392.0], [67.3, 392.0], [67.4, 392.0], [67.5, 392.0], [67.6, 392.0], [67.7, 392.0], [67.8, 392.0], [67.9, 392.0], [68.0, 393.0], [68.1, 393.0], [68.2, 393.0], [68.3, 393.0], [68.4, 394.0], [68.5, 394.0], [68.6, 394.0], [68.7, 395.0], [68.8, 395.0], [68.9, 395.0], [69.0, 395.0], [69.1, 395.0], [69.2, 395.0], [69.3, 395.0], [69.4, 395.0], [69.5, 395.0], [69.6, 395.0], [69.7, 396.0], [69.8, 396.0], [69.9, 396.0], [70.0, 397.0], [70.1, 397.0], [70.2, 397.0], [70.3, 397.0], [70.4, 397.0], [70.5, 397.0], [70.6, 397.0], [70.7, 397.0], [70.8, 397.0], [70.9, 397.0], [71.0, 398.0], [71.1, 398.0], [71.2, 398.0], [71.3, 398.0], [71.4, 399.0], [71.5, 399.0], [71.6, 399.0], [71.7, 399.0], [71.8, 399.0], [71.9, 399.0], [72.0, 400.0], [72.1, 400.0], [72.2, 400.0], [72.3, 400.0], [72.4, 404.0], [72.5, 404.0], [72.6, 404.0], [72.7, 407.0], [72.8, 407.0], [72.9, 407.0], [73.0, 409.0], [73.1, 409.0], [73.2, 409.0], [73.3, 409.0], [73.4, 410.0], [73.5, 410.0], [73.6, 410.0], [73.7, 411.0], [73.8, 411.0], [73.9, 411.0], [74.0, 412.0], [74.1, 412.0], [74.2, 412.0], [74.3, 412.0], [74.4, 415.0], [74.5, 415.0], [74.6, 415.0], [74.7, 418.0], [74.8, 418.0], [74.9, 418.0], [75.0, 422.0], [75.1, 422.0], [75.2, 422.0], [75.3, 422.0], [75.4, 422.0], [75.5, 422.0], [75.6, 422.0], [75.7, 422.0], [75.8, 422.0], [75.9, 422.0], [76.0, 423.0], [76.1, 423.0], [76.2, 423.0], [76.3, 423.0], [76.4, 425.0], [76.5, 425.0], [76.6, 425.0], [76.7, 433.0], [76.8, 433.0], [76.9, 433.0], [77.0, 433.0], [77.1, 433.0], [77.2, 433.0], [77.3, 433.0], [77.4, 435.0], [77.5, 435.0], [77.6, 435.0], [77.7, 436.0], [77.8, 436.0], [77.9, 436.0], [78.0, 438.0], [78.1, 438.0], [78.2, 438.0], [78.3, 438.0], [78.4, 438.0], [78.5, 438.0], [78.6, 438.0], [78.7, 442.0], [78.8, 442.0], [78.9, 442.0], [79.0, 443.0], [79.1, 443.0], [79.2, 443.0], [79.3, 443.0], [79.4, 443.0], [79.5, 443.0], [79.6, 443.0], [79.7, 444.0], [79.8, 444.0], [79.9, 444.0], [80.0, 444.0], [80.1, 444.0], [80.2, 444.0], [80.3, 444.0], [80.4, 444.0], [80.5, 444.0], [80.6, 444.0], [80.7, 446.0], [80.8, 446.0], [80.9, 446.0], [81.0, 449.0], [81.1, 449.0], [81.2, 449.0], [81.3, 449.0], [81.4, 450.0], [81.5, 450.0], [81.6, 450.0], [81.7, 451.0], [81.8, 451.0], [81.9, 451.0], [82.0, 451.0], [82.1, 451.0], [82.2, 451.0], [82.3, 451.0], [82.4, 451.0], [82.5, 451.0], [82.6, 451.0], [82.7, 452.0], [82.8, 452.0], [82.9, 452.0], [83.0, 452.0], [83.1, 452.0], [83.2, 452.0], [83.3, 452.0], [83.4, 452.0], [83.5, 452.0], [83.6, 452.0], [83.7, 455.0], [83.8, 455.0], [83.9, 455.0], [84.0, 459.0], [84.1, 459.0], [84.2, 459.0], [84.3, 459.0], [84.4, 463.0], [84.5, 463.0], [84.6, 463.0], [84.7, 463.0], [84.8, 463.0], [84.9, 463.0], [85.0, 463.0], [85.1, 463.0], [85.2, 463.0], [85.3, 463.0], [85.4, 468.0], [85.5, 468.0], [85.6, 468.0], [85.7, 468.0], [85.8, 468.0], [85.9, 468.0], [86.0, 470.0], [86.1, 470.0], [86.2, 470.0], [86.3, 470.0], [86.4, 472.0], [86.5, 472.0], [86.6, 472.0], [86.7, 472.0], [86.8, 472.0], [86.9, 472.0], [87.0, 472.0], [87.1, 472.0], [87.2, 472.0], [87.3, 472.0], [87.4, 473.0], [87.5, 473.0], [87.6, 473.0], [87.7, 474.0], [87.8, 474.0], [87.9, 474.0], [88.0, 475.0], [88.1, 475.0], [88.2, 475.0], [88.3, 475.0], [88.4, 477.0], [88.5, 477.0], [88.6, 477.0], [88.7, 477.0], [88.8, 477.0], [88.9, 477.0], [89.0, 478.0], [89.1, 478.0], [89.2, 478.0], [89.3, 478.0], [89.4, 480.0], [89.5, 480.0], [89.6, 480.0], [89.7, 482.0], [89.8, 482.0], [89.9, 482.0], [90.0, 484.0], [90.1, 484.0], [90.2, 484.0], [90.3, 484.0], [90.4, 484.0], [90.5, 484.0], [90.6, 484.0], [90.7, 489.0], [90.8, 489.0], [90.9, 489.0], [91.0, 493.0], [91.1, 493.0], [91.2, 493.0], [91.3, 493.0], [91.4, 511.0], [91.5, 511.0], [91.6, 511.0], [91.7, 521.0], [91.8, 521.0], [91.9, 521.0], [92.0, 525.0], [92.1, 525.0], [92.2, 525.0], [92.3, 525.0], [92.4, 562.0], [92.5, 562.0], [92.6, 562.0], [92.7, 578.0], [92.8, 578.0], [92.9, 578.0], [93.0, 620.0], [93.1, 620.0], [93.2, 620.0], [93.3, 620.0], [93.4, 643.0], [93.5, 643.0], [93.6, 643.0], [93.7, 660.0], [93.8, 660.0], [93.9, 660.0], [94.0, 718.0], [94.1, 718.0], [94.2, 718.0], [94.3, 718.0], [94.4, 766.0], [94.5, 766.0], [94.6, 766.0], [94.7, 767.0], [94.8, 767.0], [94.9, 767.0], [95.0, 777.0], [95.1, 777.0], [95.2, 777.0], [95.3, 777.0], [95.4, 799.0], [95.5, 799.0], [95.6, 799.0], [95.7, 800.0], [95.8, 800.0], [95.9, 800.0], [96.0, 836.0], [96.1, 836.0], [96.2, 836.0], [96.3, 836.0], [96.4, 837.0], [96.5, 837.0], [96.6, 837.0], [96.7, 838.0], [96.8, 838.0], [96.9, 838.0], [97.0, 873.0], [97.1, 873.0], [97.2, 873.0], [97.3, 873.0], [97.4, 874.0], [97.5, 874.0], [97.6, 874.0], [97.7, 890.0], [97.8, 890.0], [97.9, 890.0], [98.0, 938.0], [98.1, 938.0], [98.2, 938.0], [98.3, 938.0], [98.4, 1199.0], [98.5, 1199.0], [98.6, 1199.0], [98.7, 1302.0], [98.8, 1302.0], [98.9, 1302.0], [99.0, 1519.0], [99.1, 1519.0], [99.2, 1519.0], [99.3, 1519.0], [99.4, 1627.0], [99.5, 1627.0], [99.6, 1627.0], [99.7, 1649.0], [99.8, 1649.0], [99.9, 1649.0]], "isOverall": false, "label": "Login Request", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 1.0, "minX": 300.0, "maxY": 216.0, "series": [{"data": [[1100.0, 1.0], [300.0, 216.0], [600.0, 3.0], [1300.0, 1.0], [700.0, 5.0], [1500.0, 1.0], [800.0, 7.0], [1600.0, 2.0], [400.0, 58.0], [900.0, 1.0], [500.0, 5.0]], "isOverall": false, "label": "Login Request", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1600.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 3.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 274.0, "series": [{"data": [[0.0, 274.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 23.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [[3.0, 3.0]], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 3.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 17.873333333333346, "minX": 1.75506042E12, "maxY": 17.873333333333346, "series": [{"data": [[1.75506042E12, 17.873333333333346]], "isOverall": false, "label": "Login Users", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.75506042E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 349.0, "minX": 1.0, "maxY": 783.875, "series": [{"data": [[2.0, 392.0], [3.0, 351.0], [4.0, 355.5], [5.0, 365.25], [6.0, 384.0], [7.0, 364.0], [8.0, 349.0], [9.0, 367.5], [10.0, 364.0], [11.0, 361.3333333333333], [12.0, 708.888888888889], [13.0, 783.875], [14.0, 484.75], [15.0, 431.72727272727275], [16.0, 468.1111111111111], [1.0, 358.0], [17.0, 400.258064516129], [18.0, 389.8125000000001], [19.0, 400.52941176470586], [20.0, 386.1428571428571], [21.0, 371.71428571428567], [22.0, 457.9677419354839], [23.0, 426.15789473684214], [24.0, 418.875], [25.0, 349.25]], "isOverall": false, "label": "Login Request", "isController": false}, {"data": [[17.873333333333346, 424.84333333333336]], "isOverall": false, "label": "Login Request-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 25.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 1119.0, "minX": 1.75506042E12, "maxY": 5251.016666666666, "series": [{"data": [[1.75506042E12, 5251.016666666666]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.75506042E12, 1119.0]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.75506042E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 424.84333333333336, "minX": 1.75506042E12, "maxY": 424.84333333333336, "series": [{"data": [[1.75506042E12, 424.84333333333336]], "isOverall": false, "label": "Login Request", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.75506042E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 424.8200000000002, "minX": 1.75506042E12, "maxY": 424.8200000000002, "series": [{"data": [[1.75506042E12, 424.8200000000002]], "isOverall": false, "label": "Login Request", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.75506042E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 33.54333333333335, "minX": 1.75506042E12, "maxY": 33.54333333333335, "series": [{"data": [[1.75506042E12, 33.54333333333335]], "isOverall": false, "label": "Login Request", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.75506042E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 332.0, "minX": 1.75506042E12, "maxY": 1302.0, "series": [{"data": [[1.75506042E12, 1302.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.75506042E12, 332.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.75506042E12, 478.4]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.75506042E12, 943.2199999999953]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.75506042E12, 373.0]], "isOverall": false, "label": "Median", "isController": false}, {"data": [[1.75506042E12, 722.7999999999984]], "isOverall": false, "label": "95th percentile", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.75506042E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 358.0, "minX": 5.0, "maxY": 1627.0, "series": [{"data": [[32.0, 373.0], [34.0, 378.0], [18.0, 363.0], [38.0, 380.0], [20.0, 419.5], [5.0, 358.0], [6.0, 938.0], [26.0, 359.0], [29.0, 379.5], [31.0, 372.0]], "isOverall": false, "label": "Successes", "isController": false}, {"data": [[6.0, 1627.0]], "isOverall": false, "label": "Failures", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 38.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 358.0, "minX": 5.0, "maxY": 1627.0, "series": [{"data": [[32.0, 373.0], [34.0, 378.0], [18.0, 363.0], [38.0, 380.0], [20.0, 419.0], [5.0, 358.0], [6.0, 938.0], [26.0, 359.0], [29.0, 379.5], [31.0, 372.0]], "isOverall": false, "label": "Successes", "isController": false}, {"data": [[6.0, 1627.0]], "isOverall": false, "label": "Failures", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 38.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 5.0, "minX": 1.75506042E12, "maxY": 5.0, "series": [{"data": [[1.75506042E12, 5.0]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.75506042E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 5.0, "minX": 1.75506042E12, "maxY": 5.0, "series": [{"data": [[1.75506042E12, 5.0]], "isOverall": false, "label": "201", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.75506042E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 0.05, "minX": 1.75506042E12, "maxY": 4.95, "series": [{"data": [[1.75506042E12, 4.95]], "isOverall": false, "label": "Login Request-success", "isController": false}, {"data": [[1.75506042E12, 0.05]], "isOverall": false, "label": "Login Request-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.75506042E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 0.05, "minX": 1.75506042E12, "maxY": 4.95, "series": [{"data": [[1.75506042E12, 4.95]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [[1.75506042E12, 0.05]], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.75506042E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

