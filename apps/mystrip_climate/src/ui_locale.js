'use strict';
const language = 'en';
const words = {
    "Status": "状态",
    "Name": "名称",
    "Field": "字段",
    "Watch": "观看",
    "Apps": "应用",
    "this app": "本应用",
    "POINT": "分",
    "Rows": "行数",
    "Climate": "空调",
    "reading": "正在读取",
    "connected": "已连接",
    "Climate Strip": "座椅与方向盘加热",
    "Your seat (driver)": "驾驶席",
    "Passenger seat": "副驾驶席",
    "Steering wheel:": "方向盘：",
    "heater stage": "加热档位",
    "Seat command:": "座椅控制方式：",
    "‹ Back": "‹ 返回",
    "Settings ›": "设置 ›",
    "Sending…": "正在发送……",
    "Climate bar: not running (install Climate Bar from the Store)": "空调栏未运行（请从商店安装 Climate Bar）",
    "Climate bar: off after quick restarts (safe mode), tap to turn it on": "多次重启后空调栏已关闭（安全模式），点按可开启",
    "Climate bar:": "空调栏：",
    "Line up the bar's buttons:": "对齐空调栏按钮：",
    "(tap for the next, or tap it on the bar)": "（点按选下一项，也可点按空调栏按钮）",
    "(tap to change)": "（点按修改）",
    "Patch behind the seat buttons:": "座椅按钮后方背景：",
    "Patch colour:": "背景颜色：",
    "Put the buttons back where they started": "恢复按钮的初始位置",
    "Tap a seat to step its heating up (off after the highest), the wheel to turn it on or off.": "点按座椅提高加热档位，最高档后关闭。点按方向盘切换加热。",
    "level ": "档位 ",
    "on": "开",
    "off": "关",
    "Seat command: stage": "座椅控制：阶段",
    "Seat command: level": "座椅控制：档位",
    "Steering wheel: ": "方向盘：",
    "Left ": "左移 ",
    "Right ": "右移 ",
    "Up ": "上移 ",
    "Down ": "下移 ",
    "Step: ": "步长：",
    "Bigger (size ": "放大（当前大小 ",
    "Smaller (size ": "缩小（当前大小 ",
    "Seat icons: always drawn (tap for never)": "座椅图标：始终绘制（点按切换）",
    "Seat icons: never drawn, BMW's only (tap for auto)": "座椅图标：仅原车（点按切换自动）",
    "Seat icons: auto, BMW's own at very high (tap for always)": "座椅图标：自动（点按切换）"
};

function t(value) {
    if (language !== 'zh-CN' || typeof value !== 'string') return value;
    if (Object.prototype.hasOwnProperty.call(words, value)) return words[value];
    const key = Object.keys(words).filter(k => k.length > 3 && value.indexOf(k) === 0)
        .sort((a, b) => b.length - a.length)[0];
    if (!key) return value;
    const rest = value.slice(key.length);
    return words[key] + (Object.prototype.hasOwnProperty.call(words, rest) ? words[rest] : rest);
}
module.exports = { t };
