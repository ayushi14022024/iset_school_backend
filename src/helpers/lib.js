'use strict';

const moment = require('moment');

function getTimestamp(timestamp, timezone) {
  let ts = moment(timestamp)
    .utc()
    .format('x');
  if (timezone) {
    ts = moment(timestamp)
      .tz(timezone)
      .format('x');
  }
  return parseInt(ts);
}

function getIsoTime() {
  const isoDate = new Date().toISOString();
  return isoDate;
}

function getRequestUrl(req) {
  return `${getProtocol(req)}://${req.get('host')}${req.originalUrl}`;
}

function getProtocol(req) {
  var proto = req.connection.encrypted ? 'https' : 'http';
  // only do this if you trust the proxy
  proto = req.headers['x-forwarded-proto'] || proto;
  return proto.split(/\s*,\s*/)[0];
}

function objectFlip(obj) {
  const newObj = {};
  Object.keys(obj).forEach(key => {
    newObj[obj[key]] = key;
  });
  return newObj;
}

const checkPagination = (pageParams) => {
  const limit = pageParams.limit ? parseInt(pageParams.limit.toString()) : 10;
  const page = pageParams.page ? parseInt(pageParams.page.toString()) : 0;
  if (!page || !limit) return null;
  return { page, limit, skip: (page - 1) * limit };
};

module.exports = {
  getTimestamp,
  getIsoTime,
  getRequestUrl,
  objectFlip,
  checkPagination
};
