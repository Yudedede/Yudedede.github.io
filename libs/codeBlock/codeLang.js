// 代码块语言识别

$(function () {
  $('#articleContent pre').each(function () {
    var $pre = $(this);
    var $code = $pre.children('code');
    var classes = [$pre.attr('class'), $code.attr('class')].join(' ');
    var match = classes.match(/(?:^|\s)language-([^\s]+)/);
    var language = $code.attr('data-language') || (match && match[1]);
    if (language) {
      $pre.before($('<div class="code_lang" title="代码语言"></div>').text(language));
    }
  });
});
