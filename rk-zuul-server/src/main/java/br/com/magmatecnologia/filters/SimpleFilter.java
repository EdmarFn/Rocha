package br.com.magmatecnologia.filters;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.netflix.zuul.ZuulFilter;
import com.netflix.zuul.context.RequestContext;

public class SimpleFilter extends ZuulFilter {

  private static Logger log = LoggerFactory.getLogger(SimpleFilter.class);

  @Override
  public String filterType() {
    return "post";
  }

  @Override
  public int filterOrder() {
    return 1;
  }

  @Override
  public boolean shouldFilter() {
    return true;
  }

  @Override
  public Object run() {
    RequestContext ctx = RequestContext.getCurrentContext();
    ctx.getResponse().addHeader("Access-Control-Allow-Headers", "*");
    ctx.getResponse().addHeader("Access-Control-Allow-Methods", "*");
    ctx.getResponse().addHeader("Access-Control-Allow-Origin", "*");

    return null;
  }
}
