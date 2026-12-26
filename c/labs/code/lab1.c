#include <stdio.h>
#include <math.h>
static void order(double *x,double *y){
    if(*x>*y){double t=*x; *x=*y; *y=t;}
}
/* 0 invalid, 1 equilateral, 2 isosceles right,
   3 isosceles, 4 right, 5 other. */
int triangle(double a,double b,double c){
    order(&a,&b); order(&b,&c); order(&a,&b);
    if(a<=0 || a+b<=c) return 0;
    double x=a/c,y=b/c, eps=1e-6;
    int iso=fabs(x-y)<eps || fabs(y-1)<eps;
    int right=fabs(x*x+y*y-1)<eps;
    if(1-x<eps) return 1;
    if(iso && right) return 2;
    if(iso) return 3;
    return right ? 4 : 5;
}
double series(int n){
    double s=0;
    for(int k=1;k<=n;k++) s+=(k%2?1.0:-1.0)/k;
    return s;
}
int prime(int n){
    if(n<2) return 0;
    for(int d=2;d<=n/d;d++)
        if(n%d==0) return 0;
    return 1;
}
int main(void){
    int a,b;
    double x,y,z;
    if(scanf("%lf%lf%lf%d%d",&x,&y,&z,&a,&b)!=5) return 1;
    if(a<=10 || a>b || b>=1000) return 1;
    printf("type=%d sum=%.6f\n",triangle(x,y,z),series(1000));
    int count=0;
    for(int n=a;n<=b;n++) if(prime(n)){
        printf("%4d",n);
        if(++count%5==0) puts("");
    }
    if(count%5) puts("");
    printf("count=%d\n",count);
    return 0;
}
